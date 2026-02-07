import { Link } from "@heroui/link";
import { Phone, Instagram, Send, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Logo } from "@/components/icons";

export const Footer = () => {
  return (
    <footer className="w-full bg-default-100 pt-10 pb-6 px-6">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo va tavsif */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Logo />
            {/* <p className="font-bold text-inherit">YASIN AERO TOUR</p> */}
          </div>
          <p className="text-default-500 text-sm">
            {siteConfig.description}
          </p>
        </div>

        {/* Foydali havolalar */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-default-700">Foydali havolalar</h3>
          <nav className="flex flex-col gap-2">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                className="text-default-500 text-sm"
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Aloqa ma'lumotlari */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-default-700">Aloqa</h3>
          <div className="flex items-center gap-2 text-default-500 text-sm">
            <Phone size={16} />
            <span>+998-91-535-64-44</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <Link
              isExternal
              aria-label="Instagram"
              className="text-default-500"
              href={siteConfig.links.twitter}
            >
              <Instagram size={20} />
            </Link>
            <Link
              isExternal
              aria-label="YouTube"
              className="text-default-500"
              href={siteConfig.links.discord}
            >
              <Youtube size={20} />
            </Link>
            <Link
              isExternal
              aria-label="Telegram"
              className="text-default-500"
              href={siteConfig.links.github}
            >
              <Send size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Pastki qator */}
      <div className="container mx-auto max-w-7xl mt-8 pt-4 border-t border-default-200">
        <p className="text-default-500 text-sm text-center">
          &copy; 2026 Yasin Aero Tour. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
};
