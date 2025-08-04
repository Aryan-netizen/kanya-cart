import WrapButton from '@/components/ui/wrap-button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <nav className='flex justify-between items-center'>
        <div>
            <Image width={239} height={58} src="/logo.svg" alt='logo' className='object-cover'></Image>
        </div>
        <ul className='flex justify-between items-center gap-9 text-[16px]'>
            <li><Link href="/"> Home </Link></li>
            <li><Link href="/collection"> Collection </Link></li>
            <li><Link href="/contact"> Contact Us </Link></li>
            <li><Link href="/about"> About Us </Link></li>
        </ul>
        <WrapButton className="mt-10" href="/docs/components/card-carousel" >
            Enqire Now
        </WrapButton>
    </nav>
  )
}

export default NavBar