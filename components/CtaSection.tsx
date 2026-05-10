import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { FadeUp } from "./MotionWrapper";

export default function CtaSection() {
  return (
    <section className="bg-[#2D2A26] py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeUp>
          <p
            className="text-xs tracking-[0.4em] uppercase text-stone-500 mb-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact us
          </p>
          <h2
            className="text-2xl md:text-3xl font-light text-stone-200 mb-3 tracking-wide"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            まずはお気軽にご相談ください
          </h2>
          <p className="text-sm text-stone-500 mb-10">
            お見積もりは無料です。解体工事・リフォームのことなら、アール・クレストにお任せください。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:042-352-8308"
              className="flex items-center gap-2 bg-[#8A6A43] text-white px-8 py-4 text-sm tracking-wide hover:bg-[#9B7A4E] transition-colors"
            >
              <Phone size={15} />
              042-352-8308
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 border border-stone-600 text-stone-300 px-8 py-4 text-sm tracking-wide hover:border-stone-400 hover:text-stone-100 transition-colors"
            >
              <Mail size={15} />
              お問い合わせフォーム
            </Link>
          </div>
          <p className="text-xs text-stone-600 mt-5">電話受付時間：平日 9:00 ～ 18:00</p>
        </FadeUp>
      </div>
    </section>
  );
}
