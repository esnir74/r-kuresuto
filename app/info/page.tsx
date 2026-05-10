import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { news } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "お知らせ | 株式会社アール・クレスト",
  description: "株式会社アール・クレストからのお知らせ一覧です。",
};

export default function InfoPage() {
  return (
    <>
      <Header />
      <PageHero
        en="Information"
        ja="お知らせ"
        image="/images/22875445_s.jpg"
        breadcrumb="お知らせ"
      />

      <section className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-3xl mx-auto">
          <div className="divide-y divide-[#E5DED2]">
            {news.map((n) => (
              <FadeUp key={n.slug}>
                <Link
                  href={`/info/${n.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 py-6 group"
                >
                  <span className="text-xs text-stone-400 w-28 shrink-0">{n.date}</span>
                  <span className="text-sm text-stone-700 group-hover:text-[#8A6A43] transition-colors flex items-center gap-1.5">
                    {n.title}
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
