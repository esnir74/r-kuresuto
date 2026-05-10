import { FadeUp } from "./MotionWrapper";

interface Props {
  en: string;
  ja: string;
  center?: boolean;
}

export default function SectionTitle({ en, ja, center = false }: Props) {
  return (
    <FadeUp className={center ? "text-center" : ""}>
      <p
        className="text-xs tracking-[0.35em] uppercase text-stone-400 mb-2"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {en}
      </p>
      <h2
        className="text-2xl md:text-4xl font-light tracking-wide text-stone-800"
        style={{ fontFamily: "'Noto Serif JP', serif" }}
      >
        {ja}
      </h2>
    </FadeUp>
  );
}
