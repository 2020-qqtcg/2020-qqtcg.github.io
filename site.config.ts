import { defineSiteConfig } from "./src/config/site";

export const siteConfig = defineSiteConfig({
  author: "Jian Mu",
  title: "Jian Mu",
  siteUrl: process.env.SITE_URL || "https://2020-qqtcg.github.io",
  description:
    "Academic homepage of Jian Mu (母舰), a Ph.D. student in Artificial Intelligence at HKUST (Guangzhou) and XPLOR Lab.",
  hero: {
    headline: "母舰",
    subheadline: "Ph.D. Student in Artificial Intelligence at HKUST (Guangzhou) · XPLOR Lab",
    profileImage: "/src/assets/portraits/profile.png",
    profileAlt: "Jian Mu's avatar: Pikachu wearing a red cap",
    profileImageWidth: 480,
    profileImageHeight: 480,
  },
  affiliations: [
    {
      role: "Ph.D. Student in Artificial Intelligence",
      department: "XPLOR Lab",
      institution: "The Hong Kong University of Science and Technology (Guangzhou)",
    },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/2020-qqtcg",
      icon: "i-mdi:github",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=hR-dd0oAAAAJ&hl=zh-CN",
      icon: "i-academicons:google-scholar",
    },
  ],
  navLinks: [
    { href: "#top", label: "Home" },
    { href: "#research-interests", label: "Research" },
    { href: "#news", label: "News" },
    { href: "#selected-publications", label: "Publications" },
    { href: "#preprints", label: "Preprints" },
    { href: "#experience", label: "Experience" },
  ],
  footer: {
    copyright: "All rights reserved.",
    showProfileLinks: false,
    showAuthor: true,
  },
});

export default siteConfig;
