"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/34318907_m.jpg"
          alt="アール・クレスト 解体工事"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs tracking-[0.4em] uppercase text-stone-300 mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Sincerity &amp; Gratitude
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-light text-white leading-snug tracking-wide mb-6"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          誠意と感謝の心
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm md:text-base text-stone-300 max-w-lg leading-relaxed"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          信用を継続し、誠意と感謝の心を尽くし、<br className="hidden md:block" />
          技術力を尽くして社会の発展に貢献します。
        </motion.p>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Scroll</span>
        <ChevronDown size={14} />
      </motion.div>
    </section>
  );
}
