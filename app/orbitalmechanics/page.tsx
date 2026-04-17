"use client";

import { motion } from "framer-motion";
import { Newsreader, Inter } from "next/font/google";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import References, { Reference } from "@/components/References";
import Image from "next/image";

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
    author: "NASA",
    year: "2026",
    title: "Kepler’s Laws of Planetary Motion",
    site: "NASA Science",
    sponsor: "NASA",
    url: "https://science.nasa.gov/",
  },
  {
    author: "NASA",
    year: "2026",
    title: "Orbital Mechanics and Gravity",
    site: "NASA Glenn Research Center",
    sponsor: "NASA",
    url: "https://www.nasa.gov/",
  },
  {
    author: "NASA",
    year: "2026",
    title: "Perigee and Apogee of the Moon",
    site: "NASA Science",
    sponsor: "NASA",
    url: "https://science.nasa.gov/",
  },
  {
    author: "NASA",
    year: "2026",
    title: "Escape Velocity and Orbital Motion",
    site: "NASA Glenn Research Center",
    sponsor: "NASA",
    url: "https://www.nasa.gov/",
  },
  {
    author: "NASA Earth Observatory",
    year: "2026",
    title: "Light and the Atmosphere",
    site: "NASA Earth Observatory",
    sponsor: "NASA",
    url: "https://earthobservatory.nasa.gov/",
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

/* ---------------- ANIMATIONS ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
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


export default function OrbitalMechanicsPage() {
  return (
    <div className="min-h-screen">
      <main className="bg-[#111214]">

        {/* ---------------- HERO (BACKGROUND IMAGE) ---------------- */}
        <section
          style={{ backgroundImage: "url('/atmosphere.jpg')" }}
          className="relative w-full h-screen bg-cover bg-center"
        >
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-black" />

          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className={`${newsreader.className} relative z-10 max-w-screen-2xl mx-auto pt-100`}
          >
            <motion.h1 variants={fadeUp} className="text-[#E2E2E5] text-9xl font-bold tracking-tighter leading-none w-[60%]">
              Orbital
            </motion.h1>

            <motion.h1 variants={fadeUp} className="text-[#E9C349] text-9xl italic tracking-tighter leading-none -mt-2">
              Mechanics
            </motion.h1>

            <motion.p variants={fadeUp} className="text-[#C6C6C9] text-2xl italic w-[70%] mt-6">
              A study of how celestial bodies move, guided by the fundamental laws of gravity and motion.
            </motion.p>
          </motion.div>
        </section>

        {/* ---------------- I. INTRO ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40 flex justify-between">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl leading-relaxed text-slate-300 w-[65%]`}
          >
            <span className={`${newsreader.className} text-7xl font-bold text-[#FFB870] pr-2`}>
              O
            </span>
            rbital mechanics explores
            the motion of objects in space, from planets and moons to human-made spacecraft. Guided by gravity, these objects follow predictable paths, and by understanding these patterns, we can map orbits, plan
            missions, and better understand the movements of the universe.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-[#5D5E61] p-10 w-[30%] rounded-lg"
          >
            <h1 className={`${newsreader.className} text-3xl text-[#E9C349] mb-5`}>
              Core Constants
            </h1>

            <p className={`${inter.className} text-base text-slate-300`}>GRAVITATIONAL PARAMETER</p>
            <p className={`${newsreader.className} text-2xl text-slate-50 mb-5`}>
              μ = GM
            </p>

            <p className={`${newsreader.className} text-2xl text-slate-50 mb-5`}>
              <Counter value={6371} /> km{" "}
              <span className="text-slate-400 text-sm ml-1">
                (NASA, 2026)
              </span>
            </p>

            <p className={`${newsreader.className} text-2xl text-slate-50`}>
              9.80665 m/s{" "}
              <span className="text-slate-400 text-sm ml-1">
                (NASA, 2026)
              </span>
            </p>
          </motion.div>
        </section>

        {/* ---------------- II. KEPLER ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50`}
          >
            I. Kepler's Elliptical Rule
          </motion.h1>

          <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-2xl text-slate-300 w-[65%] mt-10 mb-10`}
          >
            Planets do not move in perfect circles. Instead, they follow elliptical (oval-shaped) paths, with the Sun positioned slightly off-centre. The shape of an orbit is described by its eccentricity: a value of zero represents a perfect circle, while values closer to one indicate more stretched, elliptical paths{" "}
            <span className="text-slate-400 text-sm ml-1">
              (NASA, 2026)
            </span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-[#FFB870] pl-8 max-w-2xl"
          >
            <p className={`${newsreader.className} text-4xl italic text-slate-50 mb-10`}>
              "The celestial motions are nothing but a continous song for several voices, perceived by the intellect, not by the ear."
            </p>
            <p className={`${newsreader.className} text-lg font-semibold italic text-[#C6C6C9] pb-20`}>
              - Johannes Kepler
            </p>
          </motion.div>
        </section>

        {/* ---------------- III. RADIAL EXTREMES ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40 p-20 flex bg-linear-to-tr from-[#1a1c1e] from-[70%] to-[#242421]">

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className={`${newsreader.className} text-5xl mb-10`}>
              <h1 className="text-slate-50">The Radial Extremes:</h1>
              <h1 className="text-[#FFB870]">Perigee & Apogee</h1>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className={`${inter.className} text-slate-300 w-[90%] text-lg mb-5`}
            >
              In an elliptical orbit, the distance between the satellite and the primary body is constantly changing. Because of this changing distance, objects move faster when they are closer to the body they orbit, and slower when they are farther away{" "}
              <span className="text-slate-400 text-sm ml-1">
                (NASA, 2026)
              </span>.
            </motion.p>

            <motion.h1 variants={fadeUp} className={`${newsreader.className} text-2xl text-slate-50 mb-2`}>
              Perigee
            </motion.h1>
            <motion.p variants={fadeUp} className="text-slate-300 text-lg mb-5">
              The point of maximum orbital velocity. The sattelite is at its minimum altitude above the planet's surface{" "}
              <span className="text-slate-400 text-sm ml-1">
                (NASA, 2026)
              </span>.
            </motion.p>

            <motion.h1 variants={fadeUp} className={`${newsreader.className} text-2xl text-slate-50 mb-2`}>
              Apogee
            </motion.h1>
            <motion.p variants={fadeUp} className="text-slate-300 text-lg">
              The point of minimum orbital velocity. Kinetic energy is at its lowest, converted into gravitational potential energy{" "}
              <span className="text-slate-400 text-sm ml-1">
                (NASA, 2026)
              </span>.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <Image
              src="/diagram.png"
              alt="diagram"
              width={400}
              height={1000}
              className="h-150 w-200"
            />
          </motion.div>
        </section>
        {/* ---------------- IV. FINAL SECTIONS ---------------- */}
        {[
          {
            title: "Why Orbits Work",
            text: "An orbit is created when an object moves sideways fast enough that, as gravity pulls it inward, it continually misses the surface below. Instead of falling straight down, it follows a curved path around the planet or star, staying in motion while constantly being pulled inward.",
          },
          {
            title: "Escape Velocity",
            text: "Escape velocity is the speed an object needs to completely break free from a planet or star’s gravity. Below this speed, the object remains bound in orbit or falls back. At or above this speed, it can leave the gravitational pull entirely.",
          },
          {
            title: "The Supermoon's Orbit",
            text: `A supermoon is not a coincidence, it is orbital mechanics in action. The Moon follows an elliptical path around Earth, meaning its distance from us is constantly changing. At perigee, its closest point, the Moon can be around 363,000 km away, while at apogee, it can be over 405,000 km away.

                   When a full moon occurs near perigee, it appears larger and brighter in the sky, up to 14% larger and 30% brighter than when it is near apogee. This change does not affect the Moon’s actual size, but it has a noticeable impact on how it appears from Earth (NASA 2026). 

                   While this explains the Moon’s size and brightness, its warm amber colour is shaped by Earth’s atmosphere. As it rises low on the horizon, its light passes through a thicker layer of air, where scattering removes shorter wavelengths, leaving behind the reds and oranges seen in the APOD image.`
          },
        ].map((section, i) => (
          <section key={i} className="max-w-screen-2xl mx-auto mt-40">

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`${newsreader.className} italic tracking-tighter text-6xl text-slate-50`}
            >
              {`${["II", "III", "IV"][i]}. ${section.title}`}
            </motion.h1>

            <div className="w-55 h-0.5 border-b-4 border-[#E9C349] mt-4" />

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`${inter.className} text-2xl text-slate-300 w-[65%] mt-10 whitespace-pre-line`}
            >
              {section.text}
            </motion.p>

          </section>
        ))}
        <References references={moonPageRefs} />
      </main>
    </div>
  );
}