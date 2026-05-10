import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "株式会社アール・クレスト | 東京の建物解体工事・リフォーム",
  description: "株式会社アール・クレストは、東京都府中市にある建設工事会社です。解体工事を中心とした建設工事、リフォーム・リノベーションや外構工事、内外装増改築工事など、幅広く対応しています。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
