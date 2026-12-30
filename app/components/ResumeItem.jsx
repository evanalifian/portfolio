import { useMDXComponents } from "@/mdx-components";
import React from "react";

export default function ResumeItem({ title, subtitle, date, image, points = [] }) {
  const components = useMDXComponents();

  const H3 = components.h3;
  const P = components.p;
  const UL = components.ul;
  const LI = components.li;
  const IMG = components.img;

  return (
    <div className='mb-7'>
      <H3>{title}</H3>
      <P>{subtitle}</P>
      <UL>
        {points.map((point) => (
          <LI key={point}>{point}</LI>
        ))}
      </UL>
      {image && <IMG src={image} alt={title} />}
    </div>
  );
}
