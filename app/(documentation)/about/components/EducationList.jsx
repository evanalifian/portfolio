import React from "react";
import { aboutData } from "@/app/data";
import ResumeItem from "../../../components/ResumeItem";

export default function EducationList() {
  const education = aboutData.education.items;

  return (
    <>
      {education.map((edu) => (
        <ResumeItem
          key={edu.school}
          title={edu.school}
          subtitle={`${edu.major} • ${edu.period}`}
          points={edu.points}
        />
      ))}
    </>
  );
}
