export type SocialLink = {
  label: string;
  href: string;
  external: boolean;
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/AashishPathak1",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/aashish-pathak",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:mr.aashishpathak.official@gmail.com",
    external: false,
  },
];
