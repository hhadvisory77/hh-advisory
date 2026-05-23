import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HH Advisory — Personal Loan Solutions",
  description: "HH Advisory provides professional bank personal loan services for working professionals and SME owners in Malaysia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-MY">
      <body>{children}</body>
    </html>
  );
}
