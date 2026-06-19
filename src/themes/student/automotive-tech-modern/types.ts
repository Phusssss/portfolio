export interface AutomotiveTechData {
  profile: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
    bio: string;
    university: string;
    major: string;
    gpa: string;
    graduationYear: string;
  };
  skills: string[];
  certifications: {
    name: string;
    issuer: string;
    date: string;
    credentialId: string;
  }[];
  projects: {
    name: string;
    category: string;
    description: string;
    technologies: string[];
    highlights: string[];
    image: string;
  }[];
  experience: {
    position: string;
    company: string;
    duration: string;
    description: string;
    achievements: string[];
  }[];
  education: {
    degree: string;
    school: string;
    duration: string;
    description: string;
  }[];
  social: {
    linkedin: string;
    github: string;
    website: string;
  };
}

export const defaultData: AutomotiveTechData = {
  profile: {
    name: "Nguyen Van An",
    title: "Automotive Technology Student",
    email: "nguyenvanan@email.com",
    phone: "+84 123 456 789",
    location: "Ho Chi Minh City, Vietnam",
    avatar: "",
    bio: "Passionate automotive technology student with hands-on experience in vehicle diagnostics, EV systems, and ADAS. Skilled in OBD-II diagnostics, CAN bus protocols, and modern automotive electronics. Eager to contribute to the future of mobility.",
    university: "Ho Chi Minh City University of Technology",
    major: "Automotive Engineering Technology",
    gpa: "3.7/4.0",
    graduationYear: "2025",
  },
  skills: [
    "OBD-II Diagnostics",
    "CAN Bus Protocol",
    "Vehicle Electronics",
    "ADAS Calibration",
    "EV Battery Systems",
    "Hybrid Powertrain",
    "Automotive SQL",
    "ECU Programming",
    "MATLAB/Simulink",
    "AutoCAD",
    "SolidWorks",
    "Python",
    "C++",
    "LabVIEW",
  ],
  certifications: [
    {
      name: "ASE Automotive Technician",
      issuer: "National Institute for Automotive Service Excellence",
      date: "2024",
      credentialId: "ASE-C12345",
    },
    {
      name: "EV Specialist Certification",
      issuer: "Electric Vehicle Institute",
      date: "2024",
      credentialId: "EVI-67890",
    },
    {
      name: "OBD-II Master Technician",
      issuer: "Automotive Training Institute",
      date: "2023",
      credentialId: "ATI-11223",
    },
  ],
  projects: [
    {
      name: "Electric Vehicle Battery Management System",
      category: "EV Technology",
      description:
        "Designed and implemented a BMS for lithium-ion battery packs with real-time monitoring and thermal management.",
      technologies: ["Arduino", "Python", "CAN Bus", "Matlab"],
      highlights: [
        "Improved battery efficiency by 15%",
        "Real-time cell voltage monitoring",
        "Temperature-based cooling control",
      ],
      image: "",
    },
    {
      name: "ADAS Sensor Integration",
      category: "Autonomous Systems",
      description:
        "Integrated LiDAR and camera sensors for advanced driver assistance systems with object detection algorithms.",
      technologies: ["ROS", "Python", "OpenCV", "C++"],
      highlights: [
        "95% accuracy in object detection",
        "Real-time processing at 30fps",
        "Integration with existing vehicle systems",
      ],
      image: "",
    },
    {
      name: "OBD-II Diagnostic Tool",
      category: "Diagnostics",
      description:
        "Developed a custom OBD-II scanner with mobile app interface for real-time vehicle diagnostics.",
      technologies: ["Arduino", "Bluetooth", "React Native", "SQLite"],
      highlights: [
        "Supports all OBD-II protocols",
        "Real-time data visualization",
        "Fault code database with 10,000+ codes",
      ],
      image: "",
    },
  ],
  experience: [
    {
      position: "Automotive Intern",
      company: "VinFast",
      duration: "Jun 2024 - Aug 2024",
      description:
        "Assisted in EV production line quality control and battery testing procedures.",
      achievements: [
        "Reduced testing time by 20% through process optimization",
        "Documented 50+ standard operating procedures",
        "Collaborated with engineering team on battery thermal management",
      ],
    },
    {
      position: "Research Assistant",
      company: "HCMUT Automotive Lab",
      duration: "Sep 2023 - May 2024",
      description:
        "Conducted research on hybrid powertrain optimization and emissions reduction.",
      achievements: [
        "Published 2 papers on hybrid vehicle efficiency",
        "Developed simulation models using MATLAB/Simulink",
        "Managed lab equipment and maintenance schedules",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Automotive Technology",
      school: "Ho Chi Minh City University of Technology",
      duration: "2021 - 2025",
      description:
        "Specialized in Electric Vehicle Systems and Automotive Electronics. Dean's List 2022-2024.",
    },
  ],
  social: {
    linkedin: "https://linkedin.com/in/nguyenvanan",
    github: "https://github.com/nguyenvanan",
    website: "https://nguyenvanan.dev",
  },
};
