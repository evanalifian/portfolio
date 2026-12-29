import Link from "next/link";
import React from "react";
import { SearchCommand } from "./SearchCommand";
import Image from "next/image";
import logo from "@/public/evanalifian_logo.png"

export default function Navbar() {
  return (
    <nav className='sticky top-0 z-20 border-b border-line bg-black/80 backdrop-blur'>
      <div className='mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-5'>
        <Link
          href='/'
          aria-label='Home'>
          <Image src={logo} alt="Evan Alifian Logo" width={160} />
        </Link>
        <SearchCommand className='ml-auto' />
      </div>
    </nav>
  );
}
