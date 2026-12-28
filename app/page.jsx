import { Kbd } from "@/components/ui/kbd";
import Footer from "./components/Footer";
import { SearchCommand } from "./components/SearchCommand";

export default function Home() {
  return (
    <>
      <Header />
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className='relative isolate flex min-h-dvh flex-col items-start justify-center px-5 py-24 text-left sm:items-center sm:text-center'>
      <div className='bg-[linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(closest-side,#000_30%,transparent)] absolute inset-0 -z-10'></div>
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,#FF443330,transparent)]'></div>
      <h1 className='bg-linear-to-b from-white to-neutral-500 bg-clip-text pb-2 text-5xl font-bold leading-normal tracking-tighter text-transparent sm:text-7xl lg:text-8xl'>
        Evan (cns.lg) Alifian
      </h1>
      <p className='mt-6 max-w-xl text-lg leading-relaxed'>
        Welcome to my portfolio playground where i mess my creation into a
        website. Use the <Kbd>Search</Kbd> to explore this web.
      </p>
      <SearchCommand className='mt-10' />
      <p id='err' role='alert' className='mt-3 min-h-5 text-sm text-accent'></p>
    </header>
  );
}
