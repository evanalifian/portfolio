import React from "react";
import { aboutData } from "@/app/data";
import ResumeItem from "../../../components/ResumeItem";

export default function CertificateList() {
  const certificates = aboutData.certificates.items;

  return (
    <>
      {certificates.map((cer) => (
        <ResumeItem
          key={cer.name}
          title={cer.name}
          subtitle={`${cer.description}`}
          image={cer.image}
        />
      ))}
    </>
  );
}
