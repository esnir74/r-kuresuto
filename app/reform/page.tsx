import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/MotionWrapper";
import Image from "next/image";

export const metadata = {
  title: "リフォーム・リノベーション | 株式会社アール・クレスト",
  description: "水回りリフォームから間取り変更、外構工事まで。東京都府中市の株式会社アール・クレストにお任せください。",
};

const reformWorks = [
  "戸建住宅のキッチンを広く、ダイニングキッチンにリフォームしました。",
  "敷地内になかった駐車場を作るため、居室を潰してビルトインの駐車スペースを新設しました。",
];

const renovationWorks = [
  "共同住宅の狭いトイレを、トイレと洗面スペースにリノベーションしました。",
  "暗く使いづらいキッチンを、明るく使いやすいキッチンにリノベーションしました。",
  "古い押入れをオープンな収納スペースにし、居室を広く使えるようにしました。",
  "2DKに区切られていた狭い間取りを、1LDKに改装しました。",
];

const otherWorks = [
  "新築の戸建住宅の外構工事を、御施主様のご要望に沿って施工しました。",
  "住宅の外構工事",
];

export default function ReformPage() {
  return (
    <>
      <Header />
      <PageHero
        en="Reform & Renovation"
        ja="リフォーム・リノベーション"
        image="/images/24674818_s.jpg"
        breadcrumb="リフォーム・リノベーション"
      />

      {/* Reform */}
      <section id="R01" className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <p
                  className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Reform
                </p>
                <h2
                  className="text-2xl md:text-3xl font-light text-stone-800 mb-5"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  アール・クレストのリフォーム
                </h2>
                <p className="text-sm text-stone-500 leading-loose mb-6">
                  アール・クレストでは、解体工事の他リフォーム事業も行っています。1軒丸ごとリフォームはもちろん、キッチンやお風呂、トイレなどの水回りのリフォーム、和室から洋室へのリフォーム、フローリングの張替など、様々なご要望にお応えします。
                  アール・クレストのスタッフが親切・丁寧に対応いたしますので、お気軽にご相談ください。
                </p>
                <ul className="flex flex-col gap-2">
                  {reformWorks.map((w) => (
                    <li key={w} className="text-xs text-stone-500 flex items-start gap-2">
                      <span className="text-[#8A6A43] shrink-0 mt-0.5">●</span>
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 relative h-72 overflow-hidden">
                <Image
                  src="/images/24674942_s.jpg"
                  alt="リフォーム施工例"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Renovation */}
      <section id="R02" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <div className="md:w-1/2">
                <p
                  className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Renovation
                </p>
                <h2
                  className="text-2xl md:text-3xl font-light text-stone-800 mb-5"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  アール・クレストのリノベーション
                </h2>
                <p className="text-sm text-stone-500 leading-loose mb-6">
                  リフォーム以外にアール・クレストでは、リノベーションもご相談いただけます。生活スタイルの変化による間取りの変更や、内装・外装の変更、耐震性を高めるための補修などをお考えの方はぜひお問い合わせください。
                </p>
                <ul className="flex flex-col gap-2">
                  {renovationWorks.map((w) => (
                    <li key={w} className="text-xs text-stone-500 flex items-start gap-2">
                      <span className="text-[#8A6A43] shrink-0 mt-0.5">●</span>
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 relative h-72 overflow-hidden">
                <Image
                  src="/images/22096224_s.jpg"
                  alt="リノベーション施工例"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Other */}
      <section id="other" className="py-24 px-6 bg-[#F7F3EA]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="Other Works" ja="その他（外構工事）" />
          <FadeUp>
            <p className="mt-6 text-sm text-stone-500 leading-loose max-w-2xl">
              アール・クレストは舗装工事、排水工事などの建物以外の工事も行っています。外構工事、土木・造成工事もお任せください。
            </p>
            <ul className="mt-6 flex flex-col gap-2">
              {otherWorks.map((w) => (
                <li key={w} className="text-xs text-stone-500 flex items-start gap-2">
                  <span className="text-[#8A6A43] shrink-0 mt-0.5">●</span>
                  {w}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-stone-500">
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
