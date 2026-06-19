import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Tesleem Oladipupo Esuola | Portfolio",
  description:
    "Portfolio of Tesleem Oladipupo Esuola, a web developer, Applied Chemistry graduate, and AI and machine learning enthusiast."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
