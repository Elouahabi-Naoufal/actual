import { forwardRef } from 'react';
import type { ComponentProps } from 'react';

import { theme } from './theme';
import { View } from './View';

type CardProps = ComponentProps<typeof View>;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, ...props }, ref) => {
    return (
      <View
        {...props}
        ref={ref}
        style={{
          marginTop: 15,
          marginLeft: 5,
          marginRight: 5,
          borderRadius: 16,
          backgroundColor: theme.cardBackground,
          border: '1px solid ' + theme.cardBorder,
          // oxlint-disable-next-line actual/no-color-literals
          boxShadow:
            '0 18px 40px -24px rgba(15, 23, 42, 0.28), 0 2px 10px -4px rgba(15, 23, 42, 0.08)',
          ...props.style,
        }}
      >
        <View
          style={{
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {children}
        </View>
      </View>
    );
  },
);

Card.displayName = 'Card';
