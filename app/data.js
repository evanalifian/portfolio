export const footerGroups = [
  {
    heading: "Pages",
    items: [
      {
        name: "Home",
        url: "/",
      },
      {
        name: "About",
        url: "/about",
      },
      {
        name: "Projects",
        url: "/projects",
      },
    ],
  },
  {
    heading: "Social Media",
    items: [
      {
        name: "Instagram",
        url: "https://instagram.com/evanalifian",
      },
      {
        name: "Threads",
        url: "https://threads.com/evanalifian",
      },
      {
        name: "GitHub",
        url: "https://github.com/evanalifian",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/evanalifian",
      },
    ],
  },
  {
    heading: "Email",
    items: [
      {
        name: "evanalifian@gmail.com",
        url: "mailto:evanalifian@gmail.com",
      },
    ],
  },
];

export const sidebarNavGroups = [
  {
    heading: "About",
    items: [
      {
        name: "Bio",
        url: "/about#bio",
      },
      {
        name: "Technical Skills",
        url: "/about#technical-skills",
      },
      {
        name: "Education",
        url: "/about#education",
      },
      {
        name: "Experiences",
        url: "/about#experiences",
      },
      {
        name: "Certificates",
        url: "/about#certificates",
      },
      {
        name: "CV",
        url: "/about#cv",
      },
    ],
  },
  {
    heading: "Projects",
    items: [
      {
        name: "Portfolio",
        url: "/projects/portfolio",
      },
    ],
  },
];

export const aboutData = {
  bio: {
    id: "bio",
    title: "Bio",
    paragraphs: [
      "I'm Evan Rafa Radya Alifian, an Informatics Engineering student at Universitas Trunojoyo Madura with an interest in web development, Information Retrieval, data analysis, and machine learning.",
      "I have experience building web applications, preparing learning materials, and teaching through workshops and lab sessions. I keep developing my technical and analytical skills, and I want to learn how data and machine learning can solve real problems.",
    ],
  },
  technicalSkills: {
    id: "technical-skills",
    title: "Technical Skills",
    groups: [
      {
        category: "Frontend",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Bootstrap",
        ],
      },
      { category: "Backend", items: ["PHP", "Laravel", "FastAPI"] },
      { category: "Programming", items: ["JavaScript", "Python"] },
      { category: "Database", items: ["MySQL"] },
      { category: "Tools", items: ["Git", "GitHub", "Microsoft Excel"] },
      {
        category: "Soft Skills",
        items: [
          "Problem Solving",
          "Analytical Thinking",
          "Teamwork",
          "Communication",
        ],
      },
    ],
  },
  education: {
    id: "education",
    title: "Education",
    items: [
      {
        school: "Universitas Trunojoyo Madura",
        major: "Informatics Engineering",
        period: "2024 - Present",
        points: [
          "Focusing on web development and Information Retrieval.",
          "Studying algorithms, data structures, databases, and software engineering.",
          "Lab assistant for Programming Algorithms and Web Programming Fundamentals.",
        ],
      },
      {
        school: "SMK Negeri 2 Bangkalan",
        major: "Software Engineering",
        period: "2021 - 2024",
        points: [
          "Learned web programming fundamentals with HTML, CSS, and JavaScript.",
          "Learned object-oriented programming with PHP and databases with MySQL.",
        ],
      },
    ],
  },

  experiences: {
    id: "experiences",
    title: "Experiences",
    items: [
      {
        role: "Co-Core Team - Academic In Charge",
        organization: "GDGoC Universitas Trunojoyo Madura",
        period: "Oct 2026 - Present",
        points: [
          "Coordinate and manage division members in planning and running academic activities.",
          "Guide members in developing relevant topics and learning materials that follow technology trends.",
          "Review material readiness for workshops and community events.",
          "Prepare and deliver Web Development material, especially Frontend Development.",
        ],
      },
      {
        role: "Core Team - Academic In Charge",
        organization: "GDGoC Universitas Trunojoyo Madura",
        period: "Oct 2025 - Nov 2026",
        points: [
          "Prepared Web Development learning materials, especially Frontend Development.",
          "Delivered material through workshops and learning sessions.",
          "Supported academic activities and members' technical skill development.",
        ],
      },
      {
        role: "Lab Assistant",
        organization: "WargaLab",
        period: "Aug 2025 - Dec 2026",
        points: [
          "Prepared lab materials for Programming Algorithms and Web Programming Fundamentals.",
          "Taught, mentored, and assessed students during lab sessions.",
          "Managed laboratory administration and operations.",
        ],
      },
      {
        role: "Frontend Developer",
        organization: "Fiesto Informatika Surabaya",
        period: "Jul 2023 - Feb 2024",
        points: [
          "Developed a web-based villa reservation invoice app.",
          "Developed a food and beverage ordering app integrated with a payment gateway.",
          "Built responsive, user-focused interfaces.",
          "Collaborated with the team on feature implementation and system integration.",
        ],
      },
    ],
  },

  certificates: {
    id: "certificates",
    title: "Certificates",
    items: [
      {
        name: "Practicum Assistant - Web Application Development",
        issuer:
          "Department of Informatics Engineering, Universitas Trunojoyo Madura",
        date: "Sep 1 - Dec 14, 2026",
        credentialId: "B/6324/UN46.3.4/PK.01.07/2026",
        description:
          "Completed duties as a practicum assistant for the Web Application Development practicum.",
        image: "/certificates/web_practicum.png",
      },
      {
        name: "WargaLab Membership",
        issuer:
          "Department of Informatics Engineering, Universitas Trunojoyo Madura",
        date: "Jul 2025 - Dec 2026",
        credentialId: "B/6323/UN46.3.4/PK.01.07/2026",
        description:
          "Completed membership with Warga Lab Informatics Engineering.",
        image: "/certificates/wargalab_2026.png",
      },
      {
        name: "Core Team - Academic In Charge",
        issuer:
          "Google Developer Groups on Campus, Universitas Trunojoyo Madura",
        date: "Academic Year 2025 - 2026",
        description:
          "Certificate of Acknowledgement for successfully serving as a Core Team member in the Academic In Charge division.",
        image: "/certificates/academic_in_charge.png",
      },
      {
        name: "Practicum Assistant - Web Programming Fundamentals",
        issuer:
          "Department of Informatics Engineering, Universitas Trunojoyo Madura",
        date: "Mar 2 - May 29, 2026",
        credentialId: "B/2749/UN46.3.4/PK.01.04/2026",
        description:
          "Completed duties as a practicum assistant for the Web Programming Fundamentals practicum.",
        image: "/certificates/basic_web_practicum.png",
      },
      {
        name: "Junior Web Programmer",
        issuer: "BNSP through LSP Teknologi Digital",
        date: "May 2026",
        description:
          "Competency certification in website development, covering user interface implementation, structured programming, data structures, debugging, and coding best practices.",
        image: "/certificates/bnsp.png",
      },
    ],
  },

  cv: {
    id: "cv",
    title: "CV",
    description: "My curriculum vitae in PDF format.",
    file: "/cv.pdf", // put the file in public/cv.pdf
    downloadName: "CV-Evan-Alifian.pdf",
  },
};
