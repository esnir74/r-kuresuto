import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/MotionWrapper";
import { strengths } from "@/lib/data";

export const metadata = {
  title: "アール・クレストのこだわり | 株式会社アール・クレスト",
  description: "株式会社アール・クレストは、安心・安全・環境への配慮・丁寧な対応の3つのお約束を大切にしています。",
};

const businessItems = [
  {
    label: "解体工事",
    items: ["建物解体工事（木造・鉄骨造・RC造）", "内装解体工事"],
  },
  {
    label: "リフォーム・リノベーション",
    items: ["リフォーム・リノベーション工事", "内外装増改築工事"],
  },
  {
    label: "その他",
    items: ["外構工事", "土木・造成工事"],
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <PageHero
        en="R-crest Policy"
        ja="アール・クレストのこだわり"
        image="/images/22799574_s.jpg"
        breadcrumb="アール・クレストのこだわり"
      />

      {/* 3 commitments */}
      <section className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Our Promises" ja="アール・クレストの特長" />
          <p className="mt-4 text-sm text-stone-500">
            株式会社アール・クレストは、お客様に3つのお約束をいたします。
          </p>

          <div className="mt-16 flex flex-col gap-16">
            {strengths.map((s, i) => (
              <FadeUp key={s.label}>
                <div className={`flex flex-col md:flex-row gap-10 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  <div className="md:w-1/2">
                    <p
                      className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-2"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {String(i + 1).padStart(2, "0")} — {s.en}
                    </p>
                    <h2
                      className="text-2xl md:text-3xl font-light text-stone-800 mb-5"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {s.label}
                    </h2>
                    <p className="text-sm text-stone-500 leading-loose">{s.description}</p>
                  </div>
                  <div className="md:w-1/2 bg-[#E5DED2] h-52 flex items-center justify-center text-stone-400 text-sm">
                    Image
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Business content */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Business content" ja="事業紹介" />

          <div className="mt-12 grid md:grid-cols-3 gap-6 items-stretch">
            {businessItems.map((b) => (
              <FadeUp key={b.label} className="h-full">
                <div className="h-full border border-[#E5DED2] p-8">
                  <h3
                    className="text-lg font-light text-stone-800 mb-4 pb-3 border-b border-[#E5DED2]"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {b.label}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {b.items.map((item) => (
                      <li key={item} className="text-sm text-stone-500 flex items-start gap-2">
                        <span className="text-[#8A6A43] mt-0.5">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </>
  );
}
