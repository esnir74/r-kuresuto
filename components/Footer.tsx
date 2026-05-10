import Link from "next/link";
import { Phone } from "lucide-react";

const links = [
  { label: "こだわり", href: "/about" },
  { label: "解体工事", href: "/demolition" },
  { label: "リフォーム・リノベーション", href: "/reform" },
  { label: "お知らせ", href: "/info" },
  { label: "お見積もり・お問い合わせ", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E1E1B] text-stone-400">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <p
              className="text-[10px] tracking-[0.35em] uppercase text-stone-500 mb-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              R-Crest Co., Ltd.
            </p>
            <p
              className="text-xl tracking-widest text-stone-200 mb-4"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              株式会社アール・クレスト
            </p>
            <p className="text-xs leading-relaxed text-stone-500">
              〒183-0015 東京都府中市清水が丘1丁目5番地7 103
            </p>
            <a
              href="tel:042-352-8308"
              className="flex items-center gap-2 text-stone-400 hover:text-stone-200 transition-colors mt-2 text-sm"
            >
              <Phone size={13} />
              042-352-8308
            </a>
            <p className="text-xs text-stone-600 mt-1">電話受付時間：平日 9:00 ～ 18:00</p>
          </div>

          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-stone-500 hover:text-stone-300 transition-colors tracking-wide"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-6 text-center">
          <p className="text-xs text-stone-600">
            © {new Date().getFullYear()} 株式会社アール・クレスト. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
