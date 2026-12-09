import { FC, ReactNode } from 'react';

import { cn } from '../../utils';
import { WallpaperLayer } from '../Wallpaper';

export type ReVerbJamProps = {
  children: ReactNode;
  className?: string;
};

export const ReVerbJamRoot: FC<ReVerbJamProps> = ({
  children,
  className,
}) => (
  <div
    className={cn(
      'surface-background text-foreground flex h-dvh flex-col overflow-hidden',
      className,
    )}
  >
    <WallpaperLayer />
    {children}
  </div>
);
