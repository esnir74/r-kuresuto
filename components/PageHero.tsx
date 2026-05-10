"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface Props {
  en: string;
  ja: string;
  image: string;
  breadcrumb?: string;
}

export default function PageHero({ en, ja, image, breadcrumb }: Props) {
  return (
    <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={ja} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/55" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-10 w-full">
        {breadcrumb && (
          <p className="text-xs text-stone-400 mb-3 tracking-wide">
            TOP &gt; {breadcrumb}
          </p>
        )}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs tracking-[0.4em] uppercase text-stone-400 mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {en}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl md:text-5xl font-light text-white tracking-wide"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          {ja}
        </motion.h1>
      </div>
    </section>
  );
}
