export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Yasin Aero Tour",
  description: "Eng yaxshi yo‘nalishlar va ishonchli xizmat.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Docs",
      href: "/docs",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "About",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "Tashkent — Abu Dabi",
      href: "/routes/tashkent-abu-dhabi",
    },
    {
      label: "Tashkent — Istanbul",
      href: "/routes/tashkent-istanbul",
    },
    {
      label: "Tashkent — Dubai",
      href: "/routes/tashkent-dubai",
    },
    {
      label: "Tashkent — Moskva",
      href: "/routes/tashkent-moscow",
    },
    {
      label: "Tashkent — Antalya",
      href: "/routes/tashkent-antalya",
    },
    {
      label: "Tizimdan chiqish",
      href: "/routes/tashkent-jeddah",
    },
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
