import React from "react";
import { aboutData } from "@/app/data";
import ResumeItem from "../../../components/ResumeItem";

export default function ExperienceList() {
  const experinces = aboutData.experiences.items;

  return (
    <>
      {experinces.map((exp) => (
        <ResumeItem
          key={exp.role}
          title={exp.role}
          subtitle={`${exp.organization} • ${exp.period}`}
          points={exp.points}
        />
      ))}
    </>
  );
}
