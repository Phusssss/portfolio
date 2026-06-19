import { AutomotiveTechData } from "./types";

export const demoData: AutomotiveTechData = {
  profile: {
    name: "Tran Minh Duc",
    title: "Automotive Technology Student",
    email: "tranminhduc@email.com",
    phone: "+84 987 654 321",
    location: "Da Nang, Vietnam",
    avatar: "",
    bio: "Dedicated automotive technology student specializing in electric vehicle systems and advanced driver assistance. Proficient in CAN bus diagnostics, ECU programming, and MATLAB simulations. Passionate about sustainable mobility and autonomous driving technologies.",
    university: "Da Nang University of Science and Technology",
    major: "Automotive Engineering Technology",
    gpa: "3.8/4.0",
    graduationYear: "2025",
  },
  skills: [
    "EV Battery Systems",
    "CAN Bus Protocol",
    "OBD-II Diagnostics",
    "ADAS Calibration",
    "ECU Programming",
    "MATLAB/Simulink",
    "LabVIEW",
    "Python",
    "C++",
    "AutoCAD",
    "SolidWorks",
    "Vehicle Dynamics",
    "Hybrid Powertrain",
    "Thermal Management",
  ],
  certifications: [
    {
      name: "Certified Automotive Technician",
      issuer: "Vietnam Automotive Industry Association",
      date: "2024",
      credentialId: "VAIA-2024-001",
    },
    {
      name: "Electric Vehicle Specialist",
      issuer: "International EV Institute",
      date: "2024",
      credentialId: "IEVI-2024-123",
    },
  ],
  projects: [
    {
      name: "Smart BMS for EV Applications",
      category: "EV Technology",
      description:
        "Developed an intelligent Battery Management System with machine learning algorithms for State of Health prediction.",
      technologies: ["Python", "TensorFlow", "Arduino", "CAN Bus"],
      highlights: [
        "98% accuracy in SOH prediction",
        "Real-time cell balancing",
        "Cloud dashboard integration",
      ],
      image: "",
    },
    {
      name: "Autonomous Emergency Braking System",
      category: "ADAS",
      description:
        "Implemented AEB using LiDAR and camera fusion with real-time object detection and classification.",
      technologies: ["ROS", "C++", "OpenCV", "LiDAR"],
      highlights: [
        "150ms reaction time",
        "99.2% detection accuracy",
        "Tested on real vehicle platform",
      ],
      image: "",
    },
    {
      name: "Remote Diagnostics Platform",
      category: "IoT",
      description:
        "Built a cloud-based vehicle diagnostics platform with real-time monitoring and predictive maintenance.",
      technologies: ["React", "Node.js", "MQTT", "PostgreSQL"],
      highlights: [
        "Supports 50+ vehicle models",
        "Predictive maintenance alerts",
        "Mobile app companion",
      ],
      image: "",
    },
  ],
  experience: [
    {
      position: "EV Systems Intern",
      company: "TESLA Vietnam",
      duration: "May 2024 - Aug 2024",
      description:
        "Assisted in battery pack assembly and testing procedures for Model 3 and Model Y vehicles.",
      achievements: [
        "Optimized battery testing workflow, reducing time by 25%",
        "Documented 30+ quality control procedures",
        "Participated in thermal management R&D project",
      ],
    },
    {
      position: "Research Assistant",
      company: "DUT Automotive Lab",
      duration: "Sep 2023 - Apr 2024",
      description:
        "Conducted research on vehicle-to-grid (V2G) technology and smart charging algorithms.",
      achievements: [
        "Published 1 paper on V2G optimization",
        "Developed MATLAB simulation for grid integration",
        "Managed 5 research projects simultaneously",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Automotive Technology",
      school: "Da Nang University of Science and Technology",
      duration: "2021 - 2025",
      description:
        "Specialized in Electric Vehicle Systems. GPA: 3.8/4.0. Scholarship recipient 2022-2024.",
    },
  ],
  social: {
    linkedin: "https://linkedin.com/in/tranminhduc",
    github: "https://github.com/tranminhduc",
    website: "https://tranminhduc.dev",
  },
};
