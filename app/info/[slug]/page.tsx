import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { news } from "@/lib/data";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} | 株式会社アール・クレスト`,
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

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
          <FadeUp>
            <Link
              href="/info"
              className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-[#8A6A43] transition-colors mb-10"
            >
              <ArrowLeft size={12} />
              お知らせ一覧へ
            </Link>

            <p className="text-xs text-stone-400 mb-3">{item.date}</p>
            <h1
              className="text-2xl md:text-3xl font-light text-stone-800 mb-10 pb-6 border-b border-[#E5DED2]"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              {item.title}
            </h1>

            <div className="text-sm text-stone-600 leading-loose whitespace-pre-line">
              {item.body}
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </>
  );
}
