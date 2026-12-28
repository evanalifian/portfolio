import React from "react";

export default function SidebarNav() {
  return (
    <aside className='text-sm md:sticky md:top-20 md:self-start'>
      <details className='group' open>
        <summary className='flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between py-2 font-semibold text-white'>
          About
          <span
            aria-hidden='true'
            className='text-subtle transition-transform group-open:rotate-90'>
            ›
          </span>
        </summary>
        <ul className='mb-2 ml-1 border-l border-line'>
          <li>
            <a
              href='about.html#bio'
              className='side block py-1.5 pl-4 hover:text-white text-brand'>
              Bio
            </a>
          </li>
          <li>
            <a
              href='about.html#skill'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Technical Skills
            </a>
          </li>
          <li>
            <a
              href='about.html#academic'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Education
            </a>
          </li>
          <li>
            <a
              href='about.html#experience'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Experience
            </a>
          </li>
          <li>
            <a
              href='about.html#sertifikat'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Certificate
            </a>
          </li>
          <li>
            <a
              href='about.html#cv'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              CV
            </a>
          </li>
        </ul>
      </details>
      <details className='group'>
        <summary className='cursor-pointer flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between py-2 font-semibold text-white'>
          Projects
          <span
            aria-hidden='true'
            className='text-[#A1A1A1] transition-transform group-open:rotate-90'>
            ›
          </span>
        </summary>
        <ul className='mb-2 ml-1 border-l border-line'>
          <li>
            <a
              href='project-villa.html'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Villa Reservation Invoice
            </a>
          </li>
          <li>
            <a
              href='project-food.html'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Food & Beverage Ordering
            </a>
          </li>
          <li>
            <a
              href='project-portfolio.html'
              className='side block py-1.5 pl-4 hover:text-white text-neutral-400'>
              Portfolio Website
            </a>
          </li>
        </ul>
      </details>
    </aside>
  );
}
