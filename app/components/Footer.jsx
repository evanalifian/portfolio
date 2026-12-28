import React from "react";
import { footerGroups } from "../data";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id='contact' className='scroll-mt-20 border-t border-line'>
      <div className='mx-auto max-w-6xl px-4 py-10 text-sm text-subtle sm:px-5'>
        <div className='grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4'>
          <FooterGroup dataGroup={footerGroups} />
          <Copyright />
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ dataGroup }) {
  return dataGroup.map((group) => (
    <div key={group.heading}>
      <HeadingGroup>{group.heading}</HeadingGroup>
      <FooterGroupList items={group.items} />
    </div>
  ));
}

function FooterGroupList({ items }) {
  return (
    <ul className='space-y-3'>
      {items.map((item) => (
        <li key={item.name}>
          <Link href={item.url} className='break-all hover:text-white'>
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Copyright() {
  return (
    <div>
      <HeadingGroup>Copyright</HeadingGroup>
      <p>© 2026 Evan Alifian. All rights reserved.</p>
    </div>
  );
}

function HeadingGroup({ children }) {
  return <h2 className='mb-4 font-semibold text-white'>{children}</h2>;
}
