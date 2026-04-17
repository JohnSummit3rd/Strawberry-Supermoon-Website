"use client";
import { motion, Variants, useScroll, useTransform } from "framer-motion"
import Image from "next/image";
import { Newsreader, Inter } from "next/font/google";
import { useInView } from "react-intersection-observer";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";


const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const container: Variants = {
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
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

type FadeInProps = {
  children: ReactNode;
};


const FadeIn = ({ children }: FadeInProps) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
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

const gridContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const gridItem: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -150]);
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <main className="bg-[#111214]">
        <motion.section
          ref={heroRef}
          style={{ backgroundImage: "url('/apod.jpg')", y }}
          className="bg-contain bg-center bg-no-repeat w-full h-screen"
        >
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-[#111214]" />
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className={`${newsreader.className} relative z-10 flex flex-col h-full max-w-screen-2xl mx-auto pt-100`}
          >
            <motion.p variants={item} className="text-[#FFB870] text-sm uppercase tracking-[0.2em]">ASTRONOMY JOURNAL FEATURE ARTICLE</motion.p>
            <motion.h1 variants={item} className="text-[#E2E2E5] text-8xl italic font-bold tracking-tighter leading-none w-[60%]">Strawberry Supermoon Over</motion.h1>
            <motion.h1 variants={item} className="text-[#E9C349] text-8xl italic font-extrabold tracking-tighter leading-none w-[60%] -mt-2">Devil's Saddle</motion.h1>
            <motion.h2 variants={item} className="text-[#C6C6C9] text-2xl italic font-medium leading-relaxed w-[35%]">A cosmic spectacle of orbital mechanics and atmospheric scattering captured over Sardinia.</motion.h2>
            <motion.button variants={item} onClick={() => router.push("/supermoon")} className="bg-[#E9C349] text-[#1A1A1A] w-[16%] mt-10 rounded-sm font-bold py-4 px-8 hover:bg-[#FFB870] transition-colors duration-300">
              Read the Full Feature →
            </motion.button>
          </motion.div>
        </motion.section>
        <FadeIn>
          <section className={`${newsreader.className} details max-w-screen-2xl mx-auto flex mt-40 justify-between gap-20`}>
            <p className={`${inter.className} text-2xl leading-relaxed text-slate-300 w-[60%]`}>
              <span className={`${newsreader.className} text-7xl font-bold text-[#FFB870] pr-2`}>L</span>ast Tuesday, the night sky over the Mediterranean transformed into an ethereal gallery. As the Moon reached its perigree, the closest point to Earth
              in its elliptical orbit, it coincided with the full moon phase, resulting in a luminous Supermoon. Over the iconic Devil's saddle in Sardinia, atmospheric
              conditions combined with the Moon's low trajectory to produce a vivid copper-pink glow. This phenomenon, while rooted in the cold precision of celestial mechanics,
              offered a moment of profound terrestrial wonder, bridging the gap between astrophysics and art.
            </p>
            <div className="coordinates bg-white/5 p-10 rounded-xl">
              <h1 className="text-xl text-[#E9C349] tracking-widest mb-5">Celestial Coordinates</h1>
              <p className="text-sm text-slate-500 uppercase tracking-[0.15em] font-bold opacity-40">OBSERVATION SITE</p>
              <p className="text-lg text-slate-200 mb-5">Devil's Saddle, Cagliari, Sardinia</p>
              <p className="text-sm text-slate-500 uppercase tracking-[0.15em] font-bold opacity-40">LUNAR DISTANCE</p>
              <p className="text-3xl text-[#FFB870] mb-5">
                <Counter value={357264} /> km
              </p>
              <p className="text-sm text-slate-500 uppercase tracking-[0.15em] font-bold opacity-40">ILLUMINATION</p>
              <p className="text-3xl text-[#FFB870]">
                <Counter value={100} suffix=".0%" />
              </p>
            </div>
          </section>
        </FadeIn>
        <FadeIn>
          <section className={`${newsreader.className} max-w-screen-2xl mx-auto mt-40`}>
            <div className="border-l-4 border-[#FFB870] pl-8 max-w-2xl">
              <p className="text-4xl italic text-slate-50 mb-10">
                "It is a beautiful and delightful sight to behold the body of the Moon."
              </p>
              <p className="text-lg font-semibold italic text-[#C6C6C9] pb-20">
                - Galileo Galilei
              </p>
            </div>
          </section>
        </FadeIn>
      </main>
      <main className="bg-black">
        <FadeIn>
          <section className={`${newsreader.className} orbital-insights max-w-screen-2xl mx-auto`}>
            <h1 className="text-6xl text-slate-50 italic tracking-tighter leading-none pt-20">
              Orbital Insights
            </h1>
            <div className="w-43.75 h-0.5 border-b-4 border-[#E9C349] mt-4" />
            <motion.div
              variants={gridContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`${newsreader.className} container grid grid-cols-2 w-full h-250 gap-8 mt-20`}
            >
              <motion.div
                variants={gridItem}
                className="row-span-2 bg-[#1A1C1E] p-15 flex flex-col justify-between h-full"
              >
                <div>
                  <Image src="/orbit.svg" alt="orbit icon" width={36} height={36} className="mb-10" />
                  <h1 className="text-slate-50 text-5xl font-bold tracking-tighter mb-10">What is a Supermoon?</h1>
                  <p className={`${inter.className} text-slate-300 text-xl leading-relaxed w-[80%]`}>
                    Scientifically known as a perigree-syzygy, a supermoon occurs when the moon is at its closest point to Earth while
                    also being full. This creates an optical illusion of a 14% larger and 30% brighter moon compared to its average size.
                  </p>
                </div>
                <div className="flex gap-2">
                  <p
                    onClick={() => router.push("/orbitalmechanics")}
                    className={`${inter.className} uppercase text-[#E9C349] font-bold tracking-wider hover:underline hover:cursor-pointer hover:underline-offset-2`}
                  >
                    EXPLORE ORBITAL MECHANICS
                  </p>
                  <Image src="/external-link.svg" alt="link" width={25} height={10} />
                </div>
              </motion.div>
              <motion.div
                variants={gridItem}
                className="bg-[#5D5E61] p-10 flex justify-between items-start gap-8"
              >
                <div className="max-w-3xl">
                  <h1 className="text-slate-50 text-5xl font-bold mb-5">
                    Rayleigh Scattering Explained
                  </h1>
                  <p className={`${inter.className} text-slate-300 text-xl leading-relaxed`}>
                    The same physics that makes our sky blue and sunsets red. As lunar light passes through Earth's thicker atmosphere near the horizon, shorter
                    blue wavelengths are scattered, leaving only the long-wave red spectrum to reach our eyes, painting the moon in warm hues.
                  </p>
                  <div className="flex gap-2 mt-5">
                    <p
                      onClick={() => router.push("/orbitalmechanics")}
                      className={`${inter.className} uppercase text-[#FFB870] font-bold tracking-wider hover:underline hover:cursor-pointer hover:underline-offset-2`}
                    >
                      EXPLORE RAYLEIGH SCATTERING
                    </p>
                    <Image src="/external-link-ong.svg" alt="link" width={25} height={10} />
                  </div>
                </div>
                <Image
                  src="/brightness.svg"
                  alt="brightness icon"
                  width={40}
                  height={40}
                  className="mt-2 shrink-0"
                />
              </motion.div>
              <motion.div
                variants={gridItem}
                className="grid grid-cols-2 gap-8 overflow-hidden"
              >
                <div className="bg-[#1A1C1E] p-15">
                  <h1 className="text-slate-50 text-3xl font-bold mb-5">The Strawberry Moon Name</h1>
                  <p className={`${inter.className} text-slate-300 text-xl leading-relaxed`}>
                    A traditional name from the Algonquin tribes, signaling the peak time to gather ripening strawberries. It has nothing to do with the colour,
                    yet ironically physics often makes it so.
                  </p>
                </div>
                <div className="bg-[#E9C349] p-15 flex flex-col items-center justify-center">
                  <h1 className={`${newsreader.className} text-[#3C2F00] text-4xl text-center mb-5 font-extrabold`}>Join the Observation</h1>
                  <p className={`${inter.className} text-[#241A00] text-center mb-10`}>Get notified of the next lunar event from our research team.</p>
                  <button className={`${inter.className} bg-[#3C2F00] text-[#E9C349] border border-[#E9C349] hover:bg-[#E9C349] hover:text-black transition-colors duration-300 py-4 px-8`}>SUBSCRIBE</button>
                </div>
              </motion.div>
            </motion.div>
          </section>
        </FadeIn>
      </main>
      <main className="bg-black pt-40">
        <FadeIn>
          <section
            style={{ backgroundImage: "url('/moon.png')" }}
            className="bg-cover bg-center bg-no-repeat w-full h-[50vh] flex items-center justify-center"
          >
            <div className="bg-[#1A1C1E] w-[25%] h-70 flex flex-col items-center justify-center">
              <h1 className={`${newsreader.className} text-4xl text-slate-50 text-center mb-8`}>Ready to dive deeper?</h1>
              <button
                onClick={() => router.push("/supermoon")}
                className={`${inter.className} bg-[#1A1C1E] text-[#E9C349] border border-[#E9C349] hover:bg-[#3C2F00] hover:text-[#E9C349] transition-colors duration-300 py-4 px-16`}
              >
                READ THE FULL FEATURE ARTICLE
              </button>
            </div>
          </section>
        </FadeIn>
      </main>
    </div>
  );
}