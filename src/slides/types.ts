import type { ComponentType } from 'react';

export interface SlideCtx {
  index: number;
  total: number;
  section: string;
}

export interface SlideEntry {
  id: string;
  title: string;
  section: string;
  Component: ComponentType<{ ctx: SlideCtx }>;
}
