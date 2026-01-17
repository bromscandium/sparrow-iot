import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import {theme} from "@/styles/theme";


const inter = Inter({
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Smart Home Security System",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <ThemeProvider theme={theme}>
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}
