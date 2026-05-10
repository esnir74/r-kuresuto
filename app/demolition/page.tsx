import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/MotionWrapper";
import { demolitionTypes, demolitionFlow, demolitionWorks } from "@/lib/data";
import Image from "next/image";

export const metadata = {
  title: "解体工事 | 株式会社アール・クレスト",
  description: "木造・鉄骨造・RC造の建物解体工事。家屋からビル・工場まで幅広く対応。東京都府中市の株式会社アール・クレスト。",
};

export default function DemolitionPage() {
  return (
    <>
      <Header />
      <PageHero
        en="Demolition"
        ja="解体工事"
        image="/images/34318907_m.jpg"
        breadcrumb="解体工事"
      />

      {/* Types */}
      <section className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Types of Demolition" ja="解体工事の種類" />

          <div className="mt-14 flex flex-col gap-16">
            {demolitionTypes.map((type, i) => (
              <FadeUp key={type.label}>
                <div className={`flex flex-col md:flex-row gap-10 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  <div className="md:w-1/2 relative h-64 overflow-hidden">
                    <Image
                      src={type.image}
                      alt={type.label}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="md:w-1/2">
                    <p
                      className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-2"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2
                      className="text-2xl font-light text-stone-800 mb-4"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {type.label}
                    </h2>
                    <p className="text-sm text-stone-500 leading-loose">{type.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionTitle en="Process" ja="解体工事の流れ" center />

          <div className="mt-14 relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#E5DED2] hidden md:block" />
            <div className="flex flex-col gap-0">
              {demolitionFlow.map((step, i) => (
                <FadeUp key={step.step} delay={i * 0.05}>
                  <div className="flex gap-6 md:gap-10 items-start py-6 border-b border-[#E5DED2] last:border-0">
                    <div className="shrink-0 w-16 flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#8A6A43] flex items-center justify-center text-white text-xs font-medium z-10 relative">
                        {step.step}
                      </div>
                    </div>
                    <div className="pt-0.5">
                      <h3
                        className="text-base font-light text-stone-800 mb-1"
                        style={{ fontFamily: "'Noto Serif JP', serif" }}
                      >
                        {step.label}
                      </h3>
                      <p className="text-sm text-stone-500 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Works */}
      <section className="py-24 px-6 bg-[#F7F3EA]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Works" ja="解体工事実績" />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demolitionWorks.map((w) => (
              <FadeUp key={w.category}>
                <div className="bg-white p-6 border border-[#E5DED2]">
                  <h3
                    className="text-sm font-medium text-stone-700 mb-4 pb-3 border-b border-[#E5DED2]"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {w.category}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {w.items.map((item) => (
                      <li key={item} className="text-xs text-stone-500 flex items-start gap-2 leading-relaxed">
                        <span className="text-[#8A6A43] mt-0.5 shrink-0">●</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <p className="mt-10 text-sm text-stone-500 text-center">
              上記以外にも、アール・クレストでは多数の実績がございます。<br />
              お見積もりやお問い合わせはお気軽にご連絡ください！
            </p>
          </FadeUp>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </>
  );
}
