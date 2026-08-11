import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "SWK Solution Work",
    template: "%s | SWK Solution Work",
  },
  description:
    "Website Company Profile SWK Solution Work sebagai media promosi digital.",
  keywords: [
    "SWK Solution Work",
    "Fabrikasi",
    "Kanopi",
    "Pagar",
    "Railing",
    "Stainless",
    "Pengelasan",
    "Company Profile",
  ],
  authors: [
    {
      name: "SWK Solution Work",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}