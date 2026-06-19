export interface SocialMediaData {
  profile: {
    name: string;
    title: string;
    major: string;
    avatar: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
    studentId: string;
    course: string;
  };
  social: {
    instagram: string;
    tiktok: string;
    youtube: string;
    linkedin: string;
    twitter: string;
  };
  skills: string[];
  research: {
    title: string;
    description: string;
    image: string;
    date: string;
    tags: string[];
  }[];
  activities: {
    title: string;
    description: string;
    image: string;
    date: string;
    role: string;
  }[];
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
}

export const defaultData: SocialMediaData = {
  profile: {
    name: "Nguyễn Văn A",
    title: "Sinh Viên Năm 3",
    major: "Công nghệ Phần mềm",
    avatar: "",
    bio: "Sinh viên Trường Đại học Yersin Đà Lạt, đam mê nghiên cứu khoa học và phát triển ứng dụng di động. Luôn tìm kiếm cơ hội học hỏi và trải nghiệm thực tế.",
    location: "Đà Lạt, Lâm Đồng",
    email: "nguyenvana@example.edu.vn",
    phone: "0912 345 678",
    studentId: "20230001",
    course: "Khóa 20 (2023 - 2027)",
  },
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
    twitter: "",
  },
  skills: [
    "React / Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "UI/UX Design",
    "Figma",
    "Git / GitHub",
    "Agile / Scrum",
  ],
  research: [
    {
      title: "Ứng dụng AI trong nhận diện bệnh lý cây trồng",
      description: "Nghiên cứu sử dụng học sâu (Deep Learning) để nhận diện các loại bệnh thường gặp trên cây trồng nông nghiệp tại Lâm Đồng, giúp nông dân phát hiện sớm và xử lý kịp thời.",
      image: "",
      date: "2025",
      tags: ["AI", "Deep Learning", "Nông nghiệp"],
    },
    {
      title: "Xây dựng nền tảng học tập trực tuyến cho sinh viên",
      description: "Phát triển hệ thống LMS (Learning Management System) tích hợp AI gợi ý nội dung học tập cá nhân hóa, phục vụ cộng đồng sinh viên YersinUni.",
      image: "",
      date: "2024",
      tags: ["EdTech", "React", "AI"],
    },
  ],
  activities: [
    {
      title: "Giải Nhất Nghiên cứu Khoa học Euréka 2025",
      description: "Đạt giải nhất cấp trường với đề tài ứng dụng AI trong nông nghiệp thông minh, được đánh giá cao bởi hội đồng giám khảo.",
      image: "",
      date: "2025",
      role: "Trưởng nhóm nghiên cứu",
    },
    {
      title: "Chương trình Yersin University Tour",
      description: "Tổ chức và hướng dẫn chương trình trải nghiệm cho hơn 200 học sinh THPT, giới thiệu về môi trường học tập và các ngành đào tạo tại YersinUni.",
      image: "",
      date: "2024",
      role: "Trưởng ban tổ chức",
    },
    {
      title: "Hội thao Sinh viên Yersin 2024",
      description: "Tham gia và đạt giải Ba nội dung Bóng rổ, đóng góp tích cực vào phong trào thể thao của trường.",
      image: "",
      date: "2024",
      role: "Đội trưởng đội bóng rổ",
    },
  ],
  experience: [
    {
      company: "YersinUni Tech Lab",
      position: "Lập trình viên thực tập",
      duration: "06/2024 - 12/2024",
      description: "Phát triển ứng dụng di động hỗ trợ quản lý học tập cho sinh viên, sử dụng React Native và Firebase.",
    },
    {
      company: "Đoàn Thanh niên YersinUni",
      position: "Phó Bí thư",
      duration: "09/2023 - 09/2024",
      description: "Phụ trách tổ chức các hoạt động phong trào, sự kiện cho hơn 5000 sinh viên trong trường.",
    },
  ],
  education: [
    {
      school: "Trường Đại học Yersin Đà Lạt",
      degree: "Cử nhân",
      field: "Công nghệ Phần mềm",
      year: "2027",
    },
  ],
};
