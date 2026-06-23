import {
  SocialMediaData as BaseSocialMediaData,
  defaultData as baseDefaultData,
} from "../social-media-parallax/types";

export interface PaperCollageData extends BaseSocialMediaData {
  heroImages: {
    left: string;
    center: string;
    right: string;
  };
  whoAmI: {
    title: string;
    text: string;
    photo1: string;
    photo2: string;
  };
  projects: {
    layout: "first" | "second" | "third";
    title: string;
    subtitle: string;
    description: string;
    image: string;
    image2: string;
    cutoutImage: string;
  }[];
}

export const defaultData: PaperCollageData = {
  ...baseDefaultData,
  heroImages: {
    left: "/assets/images/avatar.jpg",
    center: "/assets/images/avatar.jpg",
    right: "/assets/images/avatar.jpg",
  },
  whoAmI: {
    title: "Who I Am",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    photo1: "",
    photo2: "",
  },
  projects: [
    {
      layout: "first",
      title: "Project",
      subtitle: "first",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      image: "",
      image2: "",
      cutoutImage: "",
    },
    {
      layout: "second",
      title: "project",
      subtitle: "second",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      image: "",
      image2: "",
      cutoutImage: "",
    },
    {
      layout: "third",
      title: "project",
      subtitle: "third",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      image: "",
      image2: "",
      cutoutImage: "",
    },
  ],
};

export type { BaseSocialMediaData as SocialMediaData };
