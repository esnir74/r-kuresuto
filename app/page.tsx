import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/MotionWrapper";
import { strengths, services, news } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />

      {/* About / Strengths */}
      <section className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="R-crest Policy" ja="アール・クレストのこだわり" />
          <p className="mt-4 text-sm text-stone-500 max-w-xl">
            株式会社アール・クレストは、お客様に3つのお約束をいたします。
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-8 items-stretch">
            {strengths.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.12} className="h-full">
                <div className="h-full border border-[#E5DED2] bg-white p-8 hover:shadow-md transition-shadow flex flex-col">
                  <p
                    className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {s.en}
                  </p>
                  <h3
                    className="text-xl font-light text-stone-800 mb-4"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {s.label}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{s.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Business content" ja="事業内容" />

          <div className="mt-14 grid md:grid-cols-3 gap-6 items-stretch">
            {services.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.1} className="h-full">
                <Link href={s.href} className="group flex flex-col h-full overflow-hidden">
                  <div className="relative h-52 shrink-0 overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.label}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-4 left-5">
                      <p
                        className="text-[10px] tracking-[0.3em] uppercase text-stone-300"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {s.en}
                      </p>
                      <p
                        className="text-lg text-white font-light"
                        style={{ fontFamily: "'Noto Serif JP', serif" }}
                      >
                        {s.label}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 border border-[#E5DED2] border-t-0 p-5">
                    <p className="text-sm text-stone-500 leading-relaxed mb-3 flex-1">{s.description}</p>
                    <span className="flex items-center gap-1 text-xs text-[#8A6A43] group-hover:gap-2 transition-all">
                      詳しく見る <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-24 px-6 bg-[#F7F3EA]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Information" ja="お知らせ" />

          <div className="mt-10 divide-y divide-[#E5DED2]">
            {news.map((n) => (
              <FadeUp key={n.slug}>
                <Link
                  href={`/info/${n.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 py-5 group hover:text-[#8A6A43] transition-colors"
                >
                  <span className="text-xs text-stone-400 w-28 shrink-0">{n.date}</span>
                  <span className="text-sm text-stone-700 group-hover:text-[#8A6A43] transition-colors flex items-center gap-1">
                    {n.title} <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/info"
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#8A6A43] border border-[#8A6A43] px-6 py-3 hover:bg-[#8A6A43] hover:text-white transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              View More <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </>
  );
}
