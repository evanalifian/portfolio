import React from "react";
import { Badge } from "@/components/ui/badge";
import { aboutData } from "@/app/data";

export default function TechnicalSkills() {
  const skillsGroup = aboutData.technicalSkills.groups;
  const skills = skillsGroup.map((skill) => skill.items);

  return (
    <div className='flex flex-wrap gap-2'>
      {skills.map((skills) =>
        skills.map((skill) => (
          <Badge key={skill} variant='outline' className='p-4'>
            {skill}
          </Badge>
        )),
      )}
    </div>
  );
}
