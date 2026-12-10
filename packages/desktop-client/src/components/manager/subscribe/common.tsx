// @ts-strict-ignore
import React, { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';

import { SvgLogo } from '@actual-app/components/icons/logo';
import { View } from '@actual-app/components/view';
import { send } from '@actual-app/core/platform/client/connection';
import * as Platform from '@actual-app/core/shared/platform';
import type { Handlers } from '@actual-app/core/types/handlers';

import {
  useSetLoginMethods,
  useSetMultiuserEnabled,
  useSetServerURL,
} from '#components/ServerContext';
import { useNavigate } from '#hooks/useNavigate';
import { useDispatch } from '#redux';
import { loggedIn } from '#users/usersSlice';

// There are two URLs that dance with each other: `/login` and
// `/bootstrap`. Both of these URLs check the state of the the server
// and make sure the user is looking at the right page. For example,
// it doesn't make sense to show the login page if the server doesn't
// have any accounts yet. It also doesn't make sense to show the
// bootstrap page if the server already has been set up with a
// password. Both pages will redirect to the other depending on state;
// they will also potentially redirect to other pages which do *not*
// do any checks.
export function useBootstrapped(redirect = true) {
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const setServerURL = useSetServerURL();
  const setMultiuserEnabled = useSetMultiuserEnabled();
  const setLoginMethods = useSetLoginMethods();

  useEffect(() => {
    let isCancelled = false;

    async function run() {
      const ensure = url => {
        if (location.pathname !== url) {
          if (redirect) {
            void navigate(url);
          }
        } else {
          setChecked(true);
        }
      };

      const url = await send('get-server-url');
      const bootstrapped = await send('get-did-bootstrap');
      if (isCancelled) {
        return;
      }
      if (url == null && !bootstrapped) {
        // A server hasn't been specified yet
        const serverURL = window.location.origin;
        const result: Awaited<
          ReturnType<Handlers['subscribe-needs-bootstrap']>
        > = await send('subscribe-needs-bootstrap', {
          url: serverURL,
        });
        if (isCancelled) {
          return;
        }

        if ('error' in result || !result.hasServer) {
          console.log('error' in result && result.error);

          const isTransientFailure =
            'error' in result && result.error === 'network-failure';
          if (Platform.isElectron || isTransientFailure) {
            void navigate('/config-server');
            return;
          }

          await setServerURL(null, { validate: false });
          if (isCancelled) {
            return;
          }
          await dispatch(loggedIn());
          if (isCancelled) {
            return;
          }
          void navigate('/');
          return;
        }

        await setServerURL(serverURL, { validate: false });
        if (isCancelled) {
          return;
        }

        setMultiuserEnabled(result.multiuser);
        setLoginMethods(result.availableLoginMethods);

        if (result.bootstrapped) {
          ensure(`/login`);
        } else {
          ensure('/bootstrap');
        }
      } else {
        const result: Awaited<
          ReturnType<Handlers['subscribe-needs-bootstrap']>
        > = await send('subscribe-needs-bootstrap');
        if (isCancelled) {
          return;
        }

        if ('error' in result) {
          void navigate('/error', { state: { error: result.error } });
        } else if (result.bootstrapped) {
          ensure(`/login`);

          if ('hasServer' in result && result.hasServer) {
            setMultiuserEnabled(result.multiuser);
            setLoginMethods(result.availableLoginMethods);
          }
        } else {
          ensure('/bootstrap');
        }
      }
    }
    void run();

    return () => {
      isCancelled = true;
    };
  }, [
    dispatch,
    location,
    navigate,
    redirect,
    setLoginMethods,
    setMultiuserEnabled,
    setServerURL,
  ]);

  return { checked };
}

type TitleProps = {
  text: string;
};
export function Title({ text }: TitleProps) {
  return (
    <h1
      style={{
        fontSize: 30,
        fontWeight: 750,
        letterSpacing: '-0.03em',
        lineHeight: 1.15,
        margin: '0 0 16px',
        // oxlint-disable-next-line actual/no-color-literals
        backgroundImage:
          'linear-gradient(120deg, #1e3a8a 0%, #2563eb 52%, #0ea5e9 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
    >
      {text}
    </h1>
  );
}

export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        width: '100%',
        maxWidth: 480,
        padding: 36,
        // oxlint-disable-next-line actual/no-color-literals
        background: 'rgba(255, 255, 255, 0.82)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        // oxlint-disable-next-line actual/no-color-literals
        border: '1px solid rgba(255, 255, 255, 0.9)',
        borderRadius: 28,
        // oxlint-disable-next-line actual/no-color-literals
        boxShadow:
          '0 40px 90px -34px rgba(30, 64, 175, 0.35), 0 12px 32px -18px rgba(15, 23, 42, 0.18)',
      }}
    >
      <View style={{ marginBottom: 18 }}>
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            // oxlint-disable-next-line actual/no-color-literals
            backgroundImage:
              'linear-gradient(140deg, #60a5fa 0%, #2563eb 55%, #1d4ed8 100%)',
            // oxlint-disable-next-line actual/no-color-literals
            boxShadow: '0 14px 30px -10px rgba(37, 99, 235, 0.7)',
          }}
        >
          <SvgLogo width={25} height={25} style={{ color: '#ffffff' }} />
        </View>
      </View>
      {children}
    </View>
  );
}
