import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "色のないマカロン",
  description: "白いマカロンの香りから、都市の記憶と風景を描く官能評価体験",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
