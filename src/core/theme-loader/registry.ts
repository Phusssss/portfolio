import { registerTheme } from "./index";

export function registerAllThemes() {
  registerTheme(
    "worker-information-technology-modern",
    () => import("@/themes/worker/information-technology-modern").then((m) => m.default)
  );
  registerTheme(
    "student-social-media-parallax",
    () => import("@/themes/student/social-media-parallax").then((m) => m.default)
  );
  registerTheme(
    "student-paper-collage-portfolio",
    () => import("@/themes/student/paper-collage-portfolio").then((m) => m.default)
  );
  registerTheme(
    "student-automotive-tech-modern",
    () => import("@/themes/student/automotive-tech-modern").then((m) => m.default)
  );
  registerTheme(
    "student-y2k-creative-portfolio",
    () => import("@/themes/student/y2k-creative-portfolio").then((m) => m.default)
  );
}
