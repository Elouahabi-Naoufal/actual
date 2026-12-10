import React from 'react';

import { theme } from '@actual-app/components/theme';

import { LoadComponent } from './util/LoadComponent';

const loadBackgroundImage = () => import('./BackgroundImage');

export function Background() {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.pageBackground,
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: '52vw',
            height: '52vw',
            left: '-14vw',
            top: '-18vw',
            borderRadius: '50%',
            // oxlint-disable-next-line actual/no-color-literals
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.20) 0%, rgba(37, 99, 235, 0) 68%)',
            filter: 'blur(10px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '46vw',
            height: '46vw',
            right: '-12vw',
            bottom: '-16vw',
            borderRadius: '50%',
            // oxlint-disable-next-line actual/no-color-literals
            background:
              'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, rgba(14, 165, 233, 0) 68%)',
            filter: 'blur(10px)',
          }}
        />
      </div>
      <svg
        viewBox="0 0 642 535"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: '100%',
        }}
      >
        <path fill="url(#paint0_linear)" d="M0 0h642v535H0z" />
        <defs>
          <linearGradient
            id="paint0_linear"
            x1="162"
            y1="23.261"
            x2="468.904"
            y2="520.44"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={theme.pageBackgroundTopLeft} />
            <stop
              offset="1"
              stopColor={theme.pageBackgroundBottomRight}
              stopOpacity="0.5"
            />
          </linearGradient>
        </defs>
        <LoadComponent importer={loadBackgroundImage} name="BackgroundImage" />
      </svg>
    </div>
  );
}
