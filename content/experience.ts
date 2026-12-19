export type ExperienceEntry = {
  company: string;
  badge: string;
  role: string;
  dates: string;
  points: string[];
};

export type EducationEntry = {
  school: string;
  badge: string;
  degree: string;
  dates: string;
  note: string;
};

export const experience: ExperienceEntry[] = [
  {
    company: "Byteztech Pvt. Ltd.",
    badge: "B",
    role: "Machine Learning Engineer Trainee · Surat, Gujarat",
    dates: "May – August 2026",
    points: [
      "Built a real-time voice AI agent on LiveKit Agents: streaming speech-to-text in, a LangGraph response layer grounded in company knowledge through RAG, and text-to-speech out, with live captions delivered over WebRTC.",
      "Tuned the full speech-to-text, retrieval and text-to-speech path for low-latency spoken replies.",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    school: "A.D. Patel Institute of Technology",
    badge: "AD",
    degree: "B.Tech, Information Technology · CVM University",
    dates: "2023 – 2027",
    note: "Graduating June 2027. CGPA 7.71.",
  },
];
