'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Newsreader } from "next/font/google";

const links = [
  { href: '/', label: 'Home' },
  { href: '/supermoon', label: 'Supermoon' },
  { href: '/orbitalmechanics', label: 'Orbital Mechanics' },
  { href: '/rayleighscattering', label: 'Rayleigh Scattering' },
]

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400'],
});

export default function Navbar() {
  const pathname = usePathname(); // ← move it up here

  return (
    <nav className="w-full p-6 bg-gray-800 text-white absolute top-0 left-0 z-50">
      <div className="max-w-screen-2xl flex justify-between items-center mx-auto">
        <section className={`${newsreader.className} text-xl font-bold tracking-tight text-[#FFE088]`}>
          <h1>UNSW Astronomy</h1>
        </section>
        <section className={`${newsreader.className} flex gap-6`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-all duration-300 hover:-translate-y-1 hover:text-[#E9C349] hover:underline hover:underline-offset-8
                ${pathname === link.href  // ← use the variable here
                  ? 'underline underline-offset-8 text-[#E9C349] -translate-y-1'
                  : 'text-[#E2E2E5]'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </section>
      </div>
    </nav>
  )
}