import Link from "next/link";
import React from "react";
import { SearchCommand } from "./SearchCommand";

export default function Navbar() {
  return (
    <nav className='sticky top-0 z-20 border-b border-line bg-black/80 backdrop-blur'>
      <div className='mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-5'>
        <Link
          href='/'
          aria-label='Home'
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white'>
          EA
        </Link>
        <SearchCommand className='ml-auto' />
      </div>
    </nav>
  );
}
