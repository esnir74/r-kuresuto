import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { Phone } from "lucide-react";

export const metadata = {
  title: "お見積もり・お問い合わせ | 株式会社アール・クレスト",
  description: "解体工事・リフォームのお見積もり・お問い合わせは株式会社アール・クレストへ。電話・フォームにてお気軽にご連絡ください。",
};

const inquiryTypes = [
  "資料請求",
  "見積もり相談",
  "解体工事",
  "リフォーム・リノベーション",
  "その他",
];

const privacyPolicy = `【個人情報の利用目的】
a) お客様のご要望に合わせたサービスをご提供するための各種ご連絡。
b) お問い合わせいただいたご質問への回答のご連絡。

● 取得した個人情報は、ご本人の同意なしに目的以外では利用しません。
● 情報が漏洩しないよう対策を講じ、従業員だけでなく委託業者も監督します。
● ご本人の同意を得ずに第三者に情報を提供しません。
● 公開された個人情報が事実と異なる場合、訂正や削除に応じます。
● 個人情報の取り扱いに関する苦情に対し、適切・迅速に対処します。`;

export default function ContactPage() {
  return (
    <>
      <Header />
      <PageHero
        en="Contact"
        ja="お見積もり・お問い合わせ"
        image="/images/5050292_s.jpg"
        breadcrumb="お見積もり・お問い合わせ"
      />

      {/* Phone */}
      <section className="py-16 px-6 bg-white border-b border-[#E5DED2]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <p
              className="text-xs tracking-[0.35em] uppercase text-stone-400 mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Phone
            </p>
            <h2
              className="text-xl font-light text-stone-700 mb-5"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              お電話でのお問い合わせ
            </h2>
            <a
              href="tel:042-352-8308"
              className="inline-flex items-center gap-3 text-3xl text-[#8A6A43] tracking-wide hover:opacity-70 transition-opacity"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Phone size={24} />
              042-352-8308
            </a>
            <p className="text-xs text-stone-400 mt-3">電話受付時間：平日 9:00 ～ 18:00</p>
          </FadeUp>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 px-6 bg-[#FAF8F3]">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p
              className="text-xs tracking-[0.35em] uppercase text-stone-400 mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Form
            </p>
            <h2
              className="text-xl font-light text-stone-700 mb-3"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              お問い合わせフォーム
            </h2>
            <p className="text-xs text-stone-500 mb-8">
              お問い合わせフォームをご利用の際は、必ず下記「個人情報保護方針」をご一読ください。
              内容に同意していただけましたら、下記フォームに必要事項をご入力の上、「入力内容確認画面へ」ボタンをクリックしてください。
              <span className="text-red-500">＊</span>は必ずご入力ください。
            </p>

            <form className="flex flex-col gap-6">
              {/* inquiry type */}
              <div>
                <label className="block text-xs text-stone-600 mb-2 tracking-wide">
                  お問い合わせ項目
                </label>
                <div className="flex flex-wrap gap-3">
                  {inquiryTypes.map((t) => (
                    <label key={t} className="flex items-center gap-1.5 text-sm text-stone-600 cursor-pointer">
                      <input type="checkbox" className="accent-[#8A6A43]" />
                      {t}
                    </label>
                  ))}
                </div>
              </div>

              {[
                { label: "社名・団体名", id: "company", type: "text", required: false },
                { label: "お名前", id: "name", type: "text", required: true },
                { label: "フリガナ", id: "kana", type: "text", required: true },
                { label: "メールアドレス", id: "email", type: "email", required: true },
                { label: "電話番号", id: "tel", type: "tel", required: true },
                { label: "FAX番号", id: "fax", type: "tel", required: false },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-xs text-stone-600 mb-1.5 tracking-wide">
                    {f.label}
                    {f.required && <span className="text-red-500 ml-1">＊</span>}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    required={f.required}
                    className="w-full border border-[#E5DED2] bg-white px-4 py-3 text-sm text-stone-700 focus:outline-none focus:border-[#8A6A43] transition-colors"
                  />
                </div>
              ))}

              {/* address */}
              <div>
                <label className="block text-xs text-stone-600 mb-1.5 tracking-wide">住所</label>
                <input
                  type="text"
                  placeholder="〒 郵便番号"
                  className="w-full border border-[#E5DED2] bg-white px-4 py-3 text-sm text-stone-700 focus:outline-none focus:border-[#8A6A43] transition-colors mb-2"
                />
                <input
                  type="text"
                  placeholder="市区町村・番地・マンション名など"
                  className="w-full border border-[#E5DED2] bg-white px-4 py-3 text-sm text-stone-700 focus:outline-none focus:border-[#8A6A43] transition-colors"
                />
              </div>

              {[
                { label: "予算", id: "budget" },
                { label: "期間", id: "period" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-xs text-stone-600 mb-1.5 tracking-wide">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type="text"
                    className="w-full border border-[#E5DED2] bg-white px-4 py-3 text-sm text-stone-700 focus:outline-none focus:border-[#8A6A43] transition-colors"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="block text-xs text-stone-600 mb-1.5 tracking-wide">
                  お問い合わせ内容
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full border border-[#E5DED2] bg-white px-4 py-3 text-sm text-stone-700 focus:outline-none focus:border-[#8A6A43] transition-colors resize-none"
                />
              </div>

              {/* Privacy */}
              <div className="border border-[#E5DED2] bg-white p-6">
                <h3 className="text-xs font-medium text-stone-700 mb-3">個人情報保護方針</h3>
                <pre className="text-xs text-stone-500 leading-relaxed whitespace-pre-line font-sans">
                  {privacyPolicy}
                </pre>
                <label className="flex items-center gap-2 mt-4 text-sm text-stone-600 cursor-pointer">
                  <input type="checkbox" className="accent-[#8A6A43]" required />
                  当社規定の「個人情報保護方針」の内容に同意する。
                </label>
              </div>

              <button
                type="submit"
                className="bg-[#8A6A43] text-white py-4 text-sm tracking-widest hover:bg-[#9B7A4E] transition-colors"
              >
                入力内容確認画面へ
              </button>
            </form>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </>
  );
}
