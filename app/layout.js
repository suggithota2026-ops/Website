
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    display: 'swap',
    preload: true,
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    display: 'swap',
    preload: false,
});

export const metadata = {
    title: {
        default: "Suggi Thota By PRK Smile",
        template: "%s | Suggi Thota By PRK Smile"
    },
    description: "PRKSmile is your trusted partner for innovative solutions and exceptional service. We're committed to delivering excellence in everything we do.",
    keywords: ["business solutions", "innovation", "technology", "consulting", "digital transformation"],
    authors: [{ name: "PRKSmile" }],
    creator: "PRKSmile",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://prksmile.com",
        title: "PRKSmile - Innovative Solutions for Your Business",
        description: "Your trusted partner for innovative solutions and exceptional service. We're committed to delivering excellence in everything we do.",
        siteName: "PRKSmile",
    },
    twitter: {
        card: "summary_large_image",
        title: "PRKSmile - Innovative Solutions for Your Business",
        description: "Your trusted partner for innovative solutions and exceptional service. We're committed to delivering excellence in everything we do.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'google-site-verification-code',
    },
};

export default function RootLayout({
    children,
}) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
