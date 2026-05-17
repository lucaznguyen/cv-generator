export const defaultCv = {
  profile: {
    photoDataUrl: "",
    firstName: "Luke",
    lastName: "Tran",
    position: "PhD Student",
    address: "Sidious University, Naboo",
    phone: "(+66) 666666666",
    email: "luke.tran@sidious.edu.naboo",
    website: "www.fb.com/luke.tran",
    linkedin: "luketran"
  },
  meta: {
    documentLabel: "Résumé",
    footerDateMode: "today",
    customFooterDate: "",
    accentColor: "#dc3522"
  },
  labels: {
    objective: "Objective",
    skills: "Skills",
    publications: "Publications",
    experience: "Experience",
    honors: "Honors & Awards",
    education: "Education",
    extracurricular: "Extracurricular Activity"
  },
  objective:
    "I am currently pursuing a PhD with a research focus on AI Security. I want a CV builder that feels academic, clean, and fast to use. This starter project recreates the overall look-and-feel of the LaTeX template in a GitHub Pages friendly way.",
  skills: [
    { label: "Orchestration", value: "Dagster" },
    { label: "Containerization", value: "Docker" },
    { label: "Database", value: "MySQL, PostgreSQL, MongoDB" },
    { label: "Dashboard", value: "Power BI, Tableau" },
    { label: "Programming", value: "Python, R, C++, LaTeX" },
    { label: "Languages", value: "Vietnamese, English, Chinese" }
  ],
  publications: [
    {
      title: "Federated Learning with Optimal Transport for Small Fine-Grained Multi-Label Classification",
      authors: "LUKE TRAN, ANAKIN SKYWALKER, YODA WAN",
      venue: "NeurIPS Main Track",
      year: "2023",
      summary:
        "This paper introduces a novel approach to federated learning for small fine-grained multi-label classification tasks, leveraging optimal transport to enhance model performance and communication efficiency across distributed clients."
    },
    {
      title: "Federated Continual Cold Start Learning",
      authors: "LUKE TRAN, ANAKIN SKYWALKER, YODA WAN",
      venue: "CVPR Main Track",
      year: "2026",
      summary:
        "wE propose a novel federated continual learning framework to address the cold start problem in recommendation systems, enabling personalized recommendations for new users while preserving data privacy across distributed clients."
    }
  ],
  experiences: [
    {
      company: "Sidious University",
      role: "Research Assistant",
      location: "Naboo",
      date: "Mar. 2024 - Aug. 2024",
      bullets:
        "Join research activities in the field of Federated Learning.\nCommunicate with teammates about ongoing projects.\nSkills including Python and Deep Learning."
    },
    {
      company: "Jedi Academy",
      role: "Teaching Assistant",
      location: "Tatooine",
      date: "Oct. 2022 - Dec. 2023",
      bullets:
        "Proposed the outline for a new course in Mathematics Foundation for Data Science.\nUsed R to demonstrate statistics problems to students.\nSkills including Python, R, and Advanced Statistics."
    }
  ],
  honors: {
    international: [
      {
        title: "Meritorious Award",
        event: "Sith Olympiad in Informatics",
        location: "USA",
        year: "2025"
      },
      {
        title: "First Prize",
        event: "Anakin Skywalker International Mathematical Competition",
        location: "Canada",
        year: "2023"
      }
    ],
    domestic: [
      {
        title: "Algebra Gold Medal",
        event: "Mustafar Mathematical Olympiad for Undergraduate Students",
        location: "Mustafar",
        year: "2019"
      },
      {
        title: "Bronze Medal",
        event: "Mustafar Mathematical Olympiad",
        location: "Mustafar",
        year: "2017"
      }
    ]
  },
  education: [
    {
      company: "Sidious University",
      role: "PhD in AI Security",
      location: "Naboo",
      date: "Aug. 2024 - Present",
      bullets:
        "Join research activities in AI Security.\nAssist teaching AI-related courses."
    },
    {
      company: "University of Naboo",
      role: "MSc in Data Science",
      location: "Naboo",
      date: "Nov. 2021 - Jan. 2024",
      bullets:
        "Courses include Advanced Statistics, Machine Learning, and Data Mining.\nValedictorian of Data Science."
    }
  ],
  extracurricular: [
    {
      company: "Jedi Student Association",
      role: "President",
      location: "Tatooine",
      date: "Jun. 2020 - Jun. 2022",
      bullets:
        "Organized monthly events for students.\nConnected students with scholarships and learning opportunities.\nManaged the association and its activities."
    }
  ]
};
