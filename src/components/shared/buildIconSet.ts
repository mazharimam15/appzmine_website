
"use client";

import React from 'react';
import { allIcons } from './TechIcons';

export type BuiltIcon = { id: string; component: React.ReactNode; color?: string };

export function buildIconSet(names: string[]): BuiltIcon[] {
  return names
    .map((name) => allIcons.find((i) => i.name === name))
    .filter((i): i is NonNullable<typeof i> => Boolean(i))
    .map((i) => {
      const Comp = i.icon as React.ElementType | undefined;
      if (!Comp) return null;
      try {
        const node = React.createElement(Comp);
        return node ? { id: i.name, component: node, color: i.color } : null;
      } catch {
        return null;
      }
    })
    .filter((x): x is BuiltIcon => Boolean(x));
}
