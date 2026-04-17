"use client";

import { motion } from "framer-motion";
import { Newsreader, Inter } from "next/font/google";
import Image from "next/image";
import References, { Reference } from "@/components/References";

const moonPageRefs: Reference[] = [
  {
    author: "NASA",
    year: "2026",
    title: "What Is Rayleigh Scattering?",
    site: "NASA Earth Observatory",
    sponsor: "NASA",
    url: "https://earthobservatory.nasa.gov/features/BlueSky",
  },
  {
    author: "Lord Rayleigh",
    year: "1871",
    title: "On the scattering of light by small particles",
    site: "Philosophical Magazine",
    sponsor: null,
    url: "https://doi.org/10.1080/14786447108640452",
  },
  {
    author: "Met Office UK",
    year: "2026",
    title: "Why is the sky blue?",
    site: "Met Office",
    sponsor: "UK Government",
    url: "https://www.metoffice.gov.uk/weather/learn-about/weather/optical-effects/why-is-the-sky-blue",
  },
  {
    author: "NASA Earth Observatory",
    year: "2026",
    title: "Earth’s atmosphere and light scattering",
    site: "NASA Earth Observatory",
    sponsor: "NASA",
    url: "https://earthobservatory.nasa.gov/",
  }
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
    transition: { staggerChildren: 0.2 },
  },
};

export default function RayleighScattering() {
  return (
    <div className="min-h-screen">
      <main className="bg-[#111214]">

        {/* ---------------- HERO ---------------- */}
        <section
          style={{ backgroundImage: "url('/fullmoon.png')" }}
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
              Rayleigh
            </motion.h1>

            <motion.h1 variants={fadeUp} className="text-[#E9C349] text-9xl italic tracking-tighter leading-none -mt-2">
              Scattering
            </motion.h1>

            <motion.p variants={fadeUp} className="text-[#C6C6C9] text-2xl italic font-medium leading-relaxed w-[70%] mt-6">
              An examination of the elastic scattering of electromagnetic radiation by particles much smaller than the wavelength of radiation, explaining the crystal blue sky and the warm red and orange tones of the setting sun.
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
              R
            </span>
            ayleigh scattering occurs when sunlight collides with gas molecules in Earth's atmosphere, nitrogen and oxygen particles far smaller than the wavelengths of visible light. Shorter wavelengths, like blue and violet, are scattered aggressively in every direction, while longer wavelengths like red and orange pass through largely undisturbed. The colour of light that reaches your eyes depends entirely on the distance it has travelled through the atmosphere to get there{" "}
            <span className="text-slate-400 text-sm ml-1">(NASA, 2026)</span>.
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

            <p className={`${inter.className} text-base text-slate-300`}>BLUE LIGHT WAVELENGTH</p>
            <p className={`${newsreader.className} text-2xl text-slate-50 mb-5`}>~450 nm</p>

            <p className={`${inter.className} text-base text-slate-300`}>RED LIGHT WAVELENGTH</p>
            <p className={`${newsreader.className} text-2xl text-slate-50 mb-5`}>~700 nm</p>

            <p className={`${inter.className} text-base text-slate-300`}>SCATTERING INTENSITY</p>
            <p className={`${newsreader.className} text-2xl text-slate-50`}>
              <span className="inline-flex flex-col items-center leading-none text-2xl">
                <span className="px-1 border-b border-current pb-0.5">1</span>
                <span className="px-1 pt-0.5">&lambda;<sup>4</sup></span>
              </span>
            </p>
          </motion.div>
        </section>

        {/* ---------------- IMAGE ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/rayleigh.png"
              alt="rayleigh"
              width={1000}
              height={700}
              className="w-full"
            />
          </motion.div>
        </section>

        {/* ---------------- QUOTE ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-[#FFB870] pl-8 max-w-2xl"
          >
            <p className={`${newsreader.className} mt-20 text-4xl italic text-slate-50 mb-10`}>
              "The light of the sky is due to the scattering of sunlight by the molecules of the atmosphere."
            </p>
            <p className={`${newsreader.className} text-lg font-semibold italic text-[#C6C6C9] pb-20`}>
              - Lord Rayleigh
            </p>
          </motion.div>
        </section>

        {/* ---------------- ZENITH / HORIZON ---------------- */}
        <section className="max-w-screen-2xl mx-auto w-full mt-40">
          <div className="flex justify-between gap-10">

            {/* Zenith */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="w-1/2"
            >
              <motion.h1 variants={fadeUp} className={`${newsreader.className} italic text-6xl text-slate-50`}>
                Zenith Moon
              </motion.h1>

              <motion.p variants={fadeUp} className={`${inter.className} text-slate-300 text-2xl mb-20 mt-5`}>
                When the Moon sits directly overhead, its light travels the shortest possible path through the atmosphere. With minimal atmosphere to pass through, very little scattering occurs, the full visible spectrum reaches your eyes largely intact, giving the Moon its familiar cool, white grey appearance <span className="text-slate-400 text-sm ml-1">(NASA, 2026)</span>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <Image src="/horizonmoon.png" alt="horizonmoon" width={600} height={700} className="w-full" />
              </motion.div>
            </motion.div>

            {/* Horizon */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="w-1/2"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <Image src="/zenithmoon.png" alt="zenithmoon" width={600} height={700} className="w-full mb-20" />
              </motion.div>

              <motion.h1 variants={fadeUp} className={`${newsreader.className} italic text-6xl text-[#FFB870]`}>
                Horizon Moon
              </motion.h1>

              <motion.p variants={fadeUp} className={`${inter.className} text-slate-300 text-2xl mt-5`}>
                When the Moon sits low on the horizon, its light cuts through a far thicker cross-section of atmosphere. The shorter blue and green wavelengths are scattered away before they can reach you. Only the longer red, orange, and gold wavelengths survive the extended journey, which is exactly why the Moon takes on that deep amber colour as it rises <span className="text-slate-400 text-sm ml-1">(Met Office, 2026)</span>.
              </motion.p>
            </motion.div>

          </div>
        </section>

        {/* ---------------- FINAL ---------------- */}
        <section className="max-w-screen-2xl mx-auto mt-40">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${newsreader.className} italic text-6xl text-slate-50`}
          >
            Why the Supermoon Looks Different
          </motion.h1>

          <div className="w-[25%] h-0.5 border-b-4 border-[#E9C349] mt-4" />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-slate-300 text-2xl w-[60%] mt-10`}
          >
            The Strawberry Supermoon is Rayleigh scattering made visible. Each frame of the time-lapse composite shows the Moon at a slightly higher elevation and with it, a measurable shift in colour <span className="text-slate-400 text-sm ml-1">(NASA Earth Observatory, 2026)</span>. Low on the horizon, the Moon burns deep red and orange,
            its light cutting through nearly 1,900km of dense lower atmosphere. As it climbs, the optical path shortens, fewer short wavelengths are scattered out, and the colour gradually cools toward gold and then white-grey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Image src="/apod.jpg" alt="apodimg" width={1000} height={1000} className="mt-10" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${inter.className} text-slate-300 text-2xl w-[60%] mt-10`}
          >
            The Moon itself isn't the variable. Its surface reflects the same light at every frame. What changes is the length of atmosphere that light must cross to reach you, and with each kilometre less, a little more of the full spectrum survives the
            journey intact<span className="text-slate-400 text-sm ml-1">(NASA Earth Observatory, 2026)</span>.
          </motion.p>
        </section>
        <References references={moonPageRefs} />
      </main>
    </div>
  );
}