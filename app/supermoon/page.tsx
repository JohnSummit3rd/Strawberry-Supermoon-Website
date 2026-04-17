"use client";

import { motion } from "framer-motion";
import { Newsreader, Inter } from "next/font/google";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import References, { Reference } from "@/components/References";
import type { Variants } from "framer-motion"

const moonPageRefs: Reference[] = [
  {
    author: "NASA",
    year: "2026",
    title: "What Is a Supermoon?",
    site: "NASA Science",
    sponsor: "NASA",
    url: "https://science.nasa.gov/moon/phases-eclipses-supermoons/supermoons/",
  },
  {
    author: "Jamie Carter",
    year: "2026",
    title: "Why does the moon turn red during a total lunar eclipse?",
    site: "Space.com",
    sponsor: "Future plc",
    url: "https://www.space.com/why-moon-turns-red-total-lunar-eclipse",
  },
  {
    author: "Bob Berman",
    year: "2025",
    title: "June 2026 Strawberry Moon: Time, dates, and facts",
    site: "Almanac.com",
    sponsor: "Yankee Publishing Inc.",
    url: "https://www.almanac.com/content/full-moon-june",
  },
];

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* ---------------- ANIMATION VARIANTS ---------------- */

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};


const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
};

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 1000;
    const stepTime = 20;
    const increment = end / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
};

export default function FindingsPage() {
  return (
    <div className="min-h-screen">
      <main className="bg-[#111214]">

        {/* ---------------- HERO ---------------- */}
        <section
          style={{ backgroundImage: "url('/strawberrysupermoon.jpg')" }}
          className="bg-contain bg-center bg-no-repeat w-full h-screen"
        >
          <div className="absolute inset-0 bg-linear-to-r from-black via-transparent to-black" />

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className={`${newsreader.className} relative z-10 flex flex-col h-full max-w-screen-2xl mx-auto pt-100`}
          >
            <motion.p variants={item} className="text-[#FFB870] text-sm uppercase tracking-[0.2em]">
              CELESTIAL REPORT
            </motion.p>

            <motion.h1 variants={item} className="text-[#E2E2E5] text-9xl font-bold tracking-tighter leading-none w-[60%]">
              Strawberry Supermoon
            </motion.h1>

            <motion.h1 variants={item} className="text-[#E9C349] text-9xl tracking-tighter italic leading-none w-[40%] -mt-2">
              Over Devil's Saddle
            </motion.h1>
          </motion.div>
        </section>

        {/* ---------------- CONTENT ---------------- */}
        <section className="details max-w-screen-2xl mx-auto mt-40">

          {/* Intro */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl leading-relaxed text-slate-300 w-[60%]`}
          >
            <span className={`${newsreader.className} text-7xl font-bold text-[#FFB870] pr-2`}>T</span>
            he Strawberry Supermoon rising over the rugged peak of Devil's Saddle captures a rare intersection of orbital motion and atmospheric effects. As the Moon approaches perigee, the closest point in its orbit to Earth, it appears noticeably larger and brighter than usual. Captured during the early hours of the June solstice, the image shows the Moon glowing in deep orange and copper tones.
          </motion.p>

          {/* ---------------- I. Mechanics ---------------- */}
          <h1 className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50 mt-40`}>
            I. The Mechanics of Proximity
          </h1>
          <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl text-slate-300 w-[60%] mt-10`}
          >
            The Moon’s orbit is slightly elliptical, creating two key points: perigee (closest to Earth) and apogee (farthest away). When a full moon occurs near perigee, it appears larger and brighter in the sky <span className="text-slate-400 text-lg ml-1">(NASA, 2026)</span>.
          </motion.p>

          {/* Perigee / Apogee cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex gap-10 w-full mt-10"
          >
            <motion.div variants={cardItem} className="bg-[#242628] p-10 w-[32%] flex flex-col items-center">
              <p className={`${newsreader.className} text-7xl text-[#FFB870] mb-5`}>
                <Counter value={363000} />
              </p>
              <p className={`${inter.className} text-[#C6C6C9]`}>PERIGEE (KM)</p>
            </motion.div>

            <motion.div variants={cardItem} className="bg-[#242628] p-10 w-[32%] flex flex-col items-center">
              <p className={`${newsreader.className} text-7xl text-slate-50 mb-5`}>
                <Counter value={405500} />
              </p>
              <p className={`${inter.className} text-[#C6C6C9]`}>APOGEE (KM)</p>
            </motion.div>
          </motion.div>

          {/* ---------------- II. Chromatic ---------------- */}
          <h1 className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50 mt-40`}>
            II. Chromatic Distortion
          </h1>
          <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl text-slate-300 w-[60%] mt-10`}
          >
            The Moon’s red-orange colour near the horizon is caused by its light passing through a thicker layer of Earth’s atmosphere, scattering shorter wavelengths and allowing longer red wavelengths to reach the observer <span className="text-slate-400 text-lg ml-1">(Carter, 2026)</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mt-10 w-250 h-150 bg-cover bg-center"
            style={{ backgroundImage: "url('/sunset.jpg')" }}
          >
            <h1 className={`${newsreader.className} text-5xl italic text-[#E9C349] pt-110 pl-10`}>
              Rayleigh Scattering Mechanism
            </h1>
            <p className={`${inter.className} text-slate-300 pl-10 w-[45%]`}>
              Shorter wavelengths scatter away, while longer red wavelengths continue toward the observer.
            </p>
            <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/60" />
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="border-l-4 border-[#FFB870] pl-8 max-w-2xl"
          >
            <p className={`${newsreader.className} mt-20 text-4xl italic text-slate-50 mb-10`}>
              "The moon is a reminder that no matter what phase you are in, you are still whole."
            </p>
          </motion.div>

          {/* ---------------- III. Cultural ---------------- */}
          <h1 className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50 mt-40`}>
            III. The Harvest & The Honey
          </h1>
          <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl text-slate-300 w-[60%] mt-10`}
          >
            The name “Strawberry Moon” comes from seasonal traditions linked to the ripening of strawberries in North America. In Europe, it was known as the “Honey Moon”, tied to early summer harvests <span className="text-slate-400 text-lg ml-1">(Berman, 2025)</span>.
          </motion.p>

          {/* ---------------- IV. Findings ---------------- */}
          <h1 className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50 mt-40`}>
            IV. 2022 Lunar Survey Findings
          </h1>
          <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} bg-[#242628] p-10 w-[50%] text-lg mt-10`}
          >
            <motion.div variants={cardItem} className="flex gap-8 mb-10">
              <Image src="/rocket.svg" alt="rocket" width={60} height={40} />
              <div>
                <p className="text-slate-50">Thermal Anomalies</p>
                <p className="text-slate-300">
                  A slight increase in infrared radiation was observed in specific lunar regions.
                </p>
              </div>
            </motion.div>

            <motion.div variants={cardItem} className="flex gap-8">
              <Image src="/satellite.svg" alt="satellite" width={60} height={40} />
              <div>
                <p className="text-slate-50">Orbital Precision</p>
                <p className="text-slate-300">
                  Measurements confirmed extremely high accuracy in predicted orbital positions.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </section>
        <References references={moonPageRefs} />
      </main>
    </div>
  );
}