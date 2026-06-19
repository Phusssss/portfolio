export interface ITModernData {
  profile: {
    name: string;
    title: string;
    avatar: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
  };
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
  };
  skills: string[];
  experience: {
    company: string;
    position: string;
    duration: string;
    description: string;
  }[];
  education: {
    school: string;
    degree: string;
    field: string;
    year: string;
  }[];
  projects: {
    name: string;
    description: string;
    technologies: string[];
    link: string;
    image: string;
    client: string;
    role: string;
    duration: string;
    detailChallenge: string;
    detailStrategy: string;
    detailResults: string;
  }[];
}

export const defaultData: ITModernData = {
  profile: {
    name: "John Doe",
    title: "Full Stack Developer",
    avatar: "",
    bio: "Passionate developer with 5+ years of experience in building web applications.",
    location: "San Francisco, CA",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
  },
  social: {
    github: "https://github.com/johndoe",
    linkedin: "https://linkedin.com/in/johndoe",
    twitter: "https://twitter.com/johndoe",
    website: "https://johndoe.dev",
  },
  skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker"],
  experience: [
    {
      company: "Tech Corp",
      position: "Senior Developer",
      duration: "2021 - Present",
      description: "Leading development of enterprise applications.",
    },
  ],
  education: [
    {
      school: "University of Technology",
      degree: "Bachelor",
      field: "Computer Science",
      year: "2019",
    },
  ],
  projects: [
    {
      name: "Project Alpha",
      description: "A full-stack web application for task management.",
      technologies: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/johndoe/alpha",
      image: "",
      client: "Tech Corp",
      role: "Lead Developer",
      duration: "6 Months",
      detailChallenge:
        "Building a scalable task management system that handles thousands of concurrent users with real-time collaboration features and complex permission workflows.",
      detailStrategy:
        "Implemented a micro-frontend architecture with WebSocket-based real-time sync, leveraging React Query for optimistic updates and Redis for session management across distributed nodes.",
      detailResults:
        "Achieved 99.9% uptime, reduced page load time by 60%, and increased user engagement by 240% within the first quarter of launch.",
    },
    {
      name: "Project Beta",
      description: "An AI-powered analytics dashboard for business intelligence.",
      technologies: ["Python", "TensorFlow", "Vue.js"],
      link: "https://github.com/johndoe/beta",
      image: "",
      client: "DataFlow Inc",
      role: "ML Engineer",
      duration: "8 Months",
      detailChallenge:
        "Creating an intuitive analytics platform that transforms raw business data into actionable insights through natural language queries and predictive modeling.",
      detailStrategy:
        "Built a custom NLP pipeline using transformer models, integrated with a Vue.js visualization layer using D3.js for interactive charts and real-time data streaming via gRPC.",
      detailResults:
        "Reduced analyst query time by 85%, improved prediction accuracy to 94%, and enabled non-technical users to generate complex reports independently.",
    },
    {
      name: "Project Gamma",
      description: "A cloud-native e-commerce platform with microservices.",
      technologies: ["Go", "Kubernetes", "React"],
      link: "https://github.com/johndoe/gamma",
      image: "",
      client: "ShopMax",
      role: "Solutions Architect",
      duration: "10 Months",
      detailChallenge:
        "Migrating a monolithic e-commerce system to cloud-native microservices while maintaining zero downtime and handling 10x traffic spikes during flash sales.",
      detailStrategy:
        "Designed event-driven architecture with Kafka for inter-service communication, implemented CQRS pattern, and deployed on Kubernetes with auto-scaling and circuit breaker patterns.",
      detailResults:
        "Achieved 99.99% availability, handled 500K concurrent users during peak sales, and reduced infrastructure costs by 40% through intelligent auto-scaling.",
    },
    {
      name: "Project Delta",
      description: "A mobile-first healthcare appointment system.",
      technologies: ["React Native", "Node.js", "PostgreSQL"],
      link: "https://github.com/johndoe/delta",
      image: "",
      client: "HealthFirst",
      role: "Fullstack Engineer",
      duration: "7 Months",
      detailChallenge:
        "Developing a HIPAA-compliant healthcare platform that streamlines patient-doctor interactions with real-time scheduling, video consultations, and secure medical record management.",
      detailStrategy:
        "Implemented end-to-end encryption with AES-256, built a real-time scheduling engine with conflict resolution algorithms, and integrated WebRTC for video consultations with adaptive bitrate streaming.",
      detailResults:
        "Onboarded 200+ clinics, reduced no-show rates by 45%, and achieved a 4.8-star rating with 50K+ active users within 3 months.",
    },
    {
      name: "Project Epsilon",
      description: "A real-time collaborative design tool for remote teams.",
      technologies: ["TypeScript", "Canvas API", "WebSockets"],
      link: "https://github.com/johndoe/epsilon",
      image: "",
      client: "DesignHub",
      role: "Creative Developer",
      duration: "5 Months",
      detailChallenge:
        "Building a Figma-like collaborative design tool that supports real-time multi-cursor editing, complex vector operations, and seamless team collaboration without latency.",
      detailStrategy:
        "Implemented CRDT-based conflict resolution for real-time sync, used WebAssembly for high-performance vector rendering, and built a custom WebSocket protocol for sub-16ms cursor propagation.",
      detailResults:
        "Supported 50+ simultaneous editors per canvas, achieved 12ms average cursor sync latency, and reduced design iteration time by 70% for distributed teams.",
    },
  ],
};
