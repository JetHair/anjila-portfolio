import React from 'react';
import { makePage } from '@keystatic/astro/ui';
import keystaticConfig from '../../keystatic.config';

const KeystaticPage = makePage(keystaticConfig);

export function KeystaticApp() {
  return <KeystaticPage />;
}
