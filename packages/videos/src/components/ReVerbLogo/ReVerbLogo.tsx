import { FC } from 'react';

import { cn } from '@reverb/ui';

import LogoFull from '../../assets/logo-full-outlined.svg?react';

type ReVerbLogoProps = {
  className?: string;
};

export const ReVerbLogo: FC<ReVerbLogoProps> = ({ className }) => (
  <LogoFull
    aria-label="ReVerb"
    className={cn('h-9 w-auto self-start', className)}
  />
);
