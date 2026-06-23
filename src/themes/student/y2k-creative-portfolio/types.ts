import {
  SocialMediaData as BaseSocialMediaData,
  defaultData as baseDefaultData,
} from "../social-media-parallax/types";

export interface Y2kCreativeData extends BaseSocialMediaData {
  heroImages: {
    left: string;
    center: string;
    right: string;
  };
  aboutMe: {
    title: string;
    description: string;
    photo: string;
    photo2: string;
    year: string;
    school: string;
  };
  introduction: {
    title: string;
    description: string;
    photo1: string;
    photo2: string;
  };
  educationData: {
    title: string;
    items: {
      year: string;
      school: string;
      description: string;
    }[];
    photo: string;
  };
  workExperience: {
    title: string;
    items: {
      year: string;
      company: string;
      description: string;
      photo: string;
    }[];
  };
}

export const defaultData: Y2kCreativeData = {
  ...baseDefaultData,
  heroImages: {
    left: "",
    center: "",
    right: "",
  },
  aboutMe: {
    title: "About Me",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at ipsum vitae lacus lobortis lacinia. Donec tristique arcu massa, at pharetra tortor feugiat non.",
    photo: "",
    photo2: "",
    year: "2020",
    school: "Larana School",
  },
  introduction: {
    title: "Introduction",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at ipsum vitae lacus lobortis lacinia. Donec tristique arcu massa, at pharetra tortor feugiat non.",
    photo1: "",
    photo2: "",
  },
  educationData: {
    title: "Education",
    items: [
      { year: "2020", school: "Larana School", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      { year: "2021", school: "Borcelle School", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      { year: "2022", school: "Liceria University", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    ],
    photo: "",
  },
  workExperience: {
    title: "Work Experience",
    items: [
      { year: "2023", company: "Studio Shodwe", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", photo: "" },
      { year: "2024", company: "Liceria & Co.", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", photo: "" },
      { year: "2025", company: "Borcelle", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", photo: "" },
    ],
  },
};

export type { BaseSocialMediaData as SocialMediaData };
