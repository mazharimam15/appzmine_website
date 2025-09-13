
'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import type { ReactNode } from 'react';

function LenisProvider({ children }: { children: ReactNode }) {
  // `options` here are the Lenis options.
  // See https://lenis.studio-freight.com/docs/options
  // for all available options.
  const options = {
    lerp: 0.1,
    duration: 1.5,
    smoothTouch: true,
  };

  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}

export { LenisProvider };
