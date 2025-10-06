import "./globals.css";
import type { Metadata } from "next";

import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'], // Specify subsets if needed
    variable: '--font-jakarta', // Define a CSS variable name
    display: 'swap',
});

export const metadata: Metadata = {
    title: "Menu Manager",
    description: "Responsive menu management app",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    return (
        <html lang="en" className={`${jakarta.variable}`}>
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link rel="icon" href="/logo.svg" />
                <title>CLOIT</title>
            </head>
            <body className="min-h-screen text-gray-900">
                {children}
            </body>
        </html>
    );
}
