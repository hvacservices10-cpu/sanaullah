'use client';

import React from 'react';

export interface LightBeamButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  /** Portfolio accent gradient: lime → mint → lime */
  gradientColors?: [string, string, string];
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
}

const sizeStyles: Record<NonNullable<LightBeamButtonProps['size']>, React.CSSProperties> = {
  sm: { padding: '0.55rem 1.2rem', fontSize: '0.85rem', fontWeight: 700 },
  md: { padding: '0.85rem 2rem', fontSize: '0.95rem', fontWeight: 800 },
  lg: { padding: '1.2rem 2.5rem', fontSize: '1.1rem', fontWeight: 800 },
};

function LightBeamButtonInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="light-beam-button__content">{children}</span>
      <div className="light-beam-button__border" />
      <div className="light-beam-button__inner" />
      <div className="light-beam-button__shine" />
    </>
  );
}

export function LightBeamButton({
  children,
  className,
  href,
  target,
  rel,
  onClick,
  gradientColors = ['#d8fe00', '#6ee7b7', '#d8fe00'],
  size = 'md',
  type = 'button',
}: LightBeamButtonProps) {
  const gradientString = `conic-gradient(from var(--gradient-angle), transparent 0%, ${gradientColors[0]} 40%, ${gradientColors[1]} 50%, transparent 60%, transparent 100%)`;

  const sharedProps = {
    onClick,
    className: `light-beam-button${className ? ` ${className}` : ''}`,
    style: {
      ...sizeStyles[size],
      '--beam-gradient': gradientString,
    } as React.CSSProperties,
  };

  if (href) {
    return (
      <a href={href} target={target} rel={rel} {...sharedProps}>
        <LightBeamButtonInner>{children}</LightBeamButtonInner>
      </a>
    );
  }

  return (
    <button type={type} {...sharedProps}>
      <LightBeamButtonInner>{children}</LightBeamButtonInner>
    </button>
  );
}

export default LightBeamButton;
