'use client';
import Image from 'next/image'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

interface NavLink {
  label: string;
  href: string;
}

interface NavBarProps {
  href?: string;
  /** Optional in-page navigation links (e.g. on the homepage). */
  navLinks?: NavLink[];
}

/**
 * The banner reads differently on Jumu'ah.
 *
 * Pinned to Pakistan rather than the visitor's own clock, because the
 * occasion belongs to the audience, not the browser: a student checking the
 * page from abroad on a Pakistani Friday should still see it.
 */
const isFridayInPakistan = () =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    weekday: 'long',
  }).format(new Date()) === 'Friday';

const NavBar = ({ href = '#pricing', navLinks }: NavBarProps) => {
  // Pages are pre-rendered at build time, so pick the Friday wording after
  // the page loads; otherwise every visitor would see the build day's text.
  const [isFriday, setIsFriday] = useState(false);
  useEffect(() => setIsFriday(isFridayInPakistan()), []);

  const banner = isFriday
    ? '🕌 Blessed Friday Discount 🕌'
    : '⏳ Limited Time Discount — Only a few hours left at this discount ⏳';

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-400 shadow-sm">
      <div className="bg-red-600 px-4 py-2 text-center text-sm font-extrabold tracking-wide text-white sm:text-base">
        {banner}
      </div>
      <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/logo.svg"
            alt="Talha's School Logo"
            width={120}
            height={120}
            className="h-16 w-auto"
            priority
          />
        </Link>

        {navLinks && navLinks.length > 0 && (
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-gray-700 transition-colors hover:text-blue-600"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        <Link
          href={href}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-colors text-sm"
        >
          Enroll Now
        </Link>
      </div>
    </nav>
  )
}

export default NavBar