'use client'

import WrapButton from '@/components/ui/wrap-button'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react' // install lucide-react if not yet installed

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div>
          <Image
            width={120}
            height={30}
            src="/logo.svg"
            alt="logo"
            className="object-cover"
          />
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex justify-between items-center gap-9 text-[16px]">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/collection">Collection</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
          <li><Link href="/about">About Us</Link></li>
        </ul>

        {/* Button (hidden on small) */}
        <div className="hidden md:block">
          <WrapButton href="/docs/components/card-carousel">
            Enquire Now
          </WrapButton>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4">
          <ul className="flex flex-col gap-4 text-[16px]">
            <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link href="/collection" onClick={() => setMenuOpen(false)}>Collection</Link></li>
            <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link></li>
            <li><Link href="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
          </ul>
          <WrapButton href="/docs/components/card-carousel" className="w-full">
            Enquire Now
          </WrapButton>
        </div>
      )}
    </nav>
  )
}

export default NavBar
