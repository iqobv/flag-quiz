'use client';

import { PropsWithChildren } from 'react';
import ThemeProvider from './ThemeProvider';

export default function MainProvider({ children }: PropsWithChildren<unknown>) {
	return <ThemeProvider>{children}</ThemeProvider>;
}
