import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.scss';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Flag Quiz',
	description: 'A fun quiz to test your knowledge of world flags.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={geistSans.variable}>{children}</body>
		</html>
	);
}
