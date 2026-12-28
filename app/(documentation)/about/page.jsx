import React from "react";

export default function AboutPage() {
  return (
    <article className='min-w-0 max-w-3xl wrap-break-word leading-7 text-neutral-300'>
      <h1 className='text-3xl font-semibold tracking-tighter sm:text-4xl text-white'>
        About
      </h1>
      <p className='mt-4 text-[#A1A1A1]'>
        My profile, skills, education, and experience.
      </p>
      <h2
        id='bio'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#bio'>
          <span className='mr-2 text-[#FF4433]'>#</span>Bio
        </a>
      </h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
        odio praesent libero. Sed cursus ante dapibus diam, sed nisi nulla quis
        sem at nibh.
      </p>
      <h2
        id='skill'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#skill'>
          <span className='mr-2 text-[#FF4433]'>#</span>Technical Skills
        </a>
      </h2>
      <div className='flex flex-wrap gap-2'>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          HTML
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          CSS
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          JavaScript
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Python
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          PHP
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Laravel
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          FastAPI
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          React
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Tailwind CSS
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Bootstrap
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Git
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          GitHub
        </span>
        <span className='rounded-lg border border-[#262626] px-2.5 py-1 text-sm'>
          Microsoft Excel
        </span>
      </div>
      <h2
        id='academic'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#academic'>
          <span className='mr-2 text-[#FF4433]'>#</span>Education
        </a>
      </h2>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>Informatics Engineering</h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          Universitas Trunojoyo Madura · 2024 – Present
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>Focus on web development and Information Retrieval.</li>
          <li>
            Studying algorithms, data structures, databases, and software
            engineering.
          </li>
          <li>
            Lab assistant for Programming Algorithms and Web Programming
            Fundamentals.
          </li>
        </ul>
      </div>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>Software Engineering</h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          SMK Negeri 2 Bangkalan · 2021 – 2024
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>Web programming fundamentals with HTML, CSS, and JavaScript.</li>
          <li>Object-oriented programming with PHP and MySQL databases.</li>
        </ul>
      </div>
      <h2
        id='experience'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#experience'>
          <span className='mr-2 text-[#FF4433]'>#</span>Experience
        </a>
      </h2>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>
          Co-Core Team, Academic In Charge
        </h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          GDGoC Universitas Trunojoyo Madura · Oct 2026 – Present
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>Coordinate division members on academic activities.</li>
          <li>Guide the development of topics and learning materials.</li>
          <li>Review material readiness for workshops and events.</li>
          <li>Prepare and deliver Frontend Development material.</li>
        </ul>
      </div>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>
          Core Team, Academic In Charge
        </h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          GDGoC Universitas Trunojoyo Madura · Oct 2025 – Nov 2026
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>Prepared Web Development material, especially Frontend.</li>
          <li>Delivered material through workshops and learning sessions.</li>
          <li>Supported academic activities and member skill development.</li>
        </ul>
      </div>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>Lab Assistant</h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          WargaLab · Aug 2025 – Dec 2026
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>
            Prepared materials for Programming Algorithms and Web Programming
            Fundamentals.
          </li>
          <li>Taught, mentored, and assessed lab students.</li>
          <li>Managed laboratory administration and operations.</li>
        </ul>
      </div>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>Frontend Developer</h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          Fiesto Informatika Surabaya · Jul 2023 – Feb 2024
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>Developed a villa reservation invoice app.</li>
          <li>
            Developed a food and beverage ordering app with a payment gateway.
          </li>
          <li>
            Built responsive interfaces and collaborated on system integration.
          </li>
        </ul>
      </div>
      <h2
        id='sertifikat'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#sertifikat'>
          <span className='mr-2 text-[#FF4433]'>#</span>Certificate
        </a>
      </h2>
      <div className='bg-[repeating-linear-gradient(315deg,#ffffff14_0_1px,transparent_1px_10px)] mb-4 flex aspect-[4/3] max-w-md items-center justify-center rounded-lg border border-[#262626] text-sm text-[#A1A1A1]'>
        Certificate image
      </div>
      <div className='mb-7'>
        <h3 className='font-semibold text-white'>Junior Web Programmer</h3>
        <p className='mb-2 text-sm text-[#A1A1A1]'>
          BNSP through LSP Teknologi Digital · May 2026
        </p>
        <ul className='list-disc space-y-1 pl-5 marker:text-[#FF4433]'>
          <li>User interface implementation and structured programming.</li>
          <li>Data structures, debugging, and best practices.</li>
        </ul>
      </div>
      <h2
        id='cv'
        className='scroll-mt-20 mb-4 mt-12 border-t border-[#262626] pt-8 text-2xl font-semibold tracking-tight text-white'>
        <a href='#cv'>
          <span className='mr-2 text-[#FF4433]'>#</span>CV
        </a>
      </h2>
      <p className='mb-4'>My curriculum vitae in PDF format.</p>
      <div className='flex flex-col gap-3 sm:flex-row'>
        <a
          href='cv.pdf'
          target='_blank'
          className='rounded-lg bg-white px-5 py-2.5 text-center text-sm font-semibold text-black hover:bg-neutral-200'>
          View CV
        </a>
        <a
          href='cv.pdf'
          download='CV-Evan-Alifian.pdf'
          className='rounded-lg border border-[#262626] px-5 py-2.5 text-center text-sm font-semibold hover:border-[#FF4433]'>
          Download CV
        </a>
      </div>
    </article>
  );
}
