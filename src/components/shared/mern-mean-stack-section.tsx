
'use client';

import React from 'react';
import { allIcons } from '@/components/shared/TechIcons';
import { SpiderNetSection } from '../about/spider-net-section';

const mernStackIcons = allIcons
  .filter(icon => ['React', 'Angular', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Firebase', 'Docker', 'Redis', 'Kubernetes'].includes(icon.name))
  .map(icon => ({ id: icon.name, component: icon.icon ? React.createElement(icon.icon) : null, color: icon.color }))
  .filter((i): i is { id: string; component: React.ReactNode; color?: string } => i.component !== null);

export function MernMeanStackSection() {
  return (
    <SpiderNetSection 
      title="MERN & MEAN Stack"
      description="We leverage the power of MERN (MongoDB, Express, React, Node.js) and MEAN (MongoDB, Express, Angular, Node.js) stacks to build robust, scalable, and high-performance web applications. This component showcases the core technologies we use."
      icons={mernStackIcons}
    />
  );
}
