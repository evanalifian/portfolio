import Image from "next/image";
import Link from "next/link";
import { Hash } from "lucide-react";

const components = {
  h1: ({ children, ...props }) => (
    <h1
      className='text-3xl mb-4 font-semibold tracking-tighter sm:text-4xl text-white'
      {...props}>
      {children}
    </h1>
  ),

  h2: ({ children, id, ...props }) => {
    return (
      <h2
        id={id}
        className='scroll-mt-20 mb-4 mt-12 border-t border-line pt-8 text-2xl font-semibold tracking-tight text-white'
        {...props}>
        <Link
          href={`#${id}`}
          className='flex  items-center hover:text-brand transition-colors'>
          <Hash className='me-2 stroke-brand' />
          {children}
        </Link>
      </h2>
    );
  },

  h3: ({ children, id, ...props }) => {
    return (
      <h3 id={id} className='font-semibold text-white' {...props}>
        <Link href={`#${id}`} className='hover:text-brand transition-colors'>
          {children}
        </Link>
      </h3>
    );
  },

  p: ({ children, ...props }) => (
    <p className='mb-4' {...props}>
      {children}
    </p>
  ),

  ul: ({ children, ...props }) => (
    <ul className='list-disc space-y-1 pl-5 marker:text-brand' {...props}>
      {children}
    </ul>
  ),

  li: ({ children, ...props }) => <li {...props}>{children}</li>,

  a: ({ children, href, ...props }) => (
    <Link href={href} {...props}>
      {children}
    </Link>
  ),

  img: ({ src, alt, ...props }) => (
    <Image
      src={src}
      alt={alt || ""}
      sizes='100vw'
      width={1200}
      height={675}
      style={{ width: "100%", height: "auto" }}
      className='bg-[repeating-linear-gradient(315deg,#ffffff14_0_1px,transparent_1px_10px)] mb-4 flex max-w-md items-center justify-center rounded-lg border border-line'
      {...props}
    />
  ),
};

export function useMDXComponents() {
  return components;
}
