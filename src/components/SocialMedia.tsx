import React from "react";
import { Github, Instagram, Linkedin, Mail, Youtube } from "lucide-react";

const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/ozlemkayasaroglu",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/ozlemkayasaroglu/",
    },
    {
      name: "Bluesky",
      // will render a local inline SVG butterfly instead of lucide icon
      icon: null,
      url: "https://bsky.app/profile/ozlemdev.bsky.social",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/@ozlemkysr",
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "https://www.youtube.com/@ozlemkayasaroglu",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:ozlemkayasaroglu@gmail.com",
    },
  ];

  return (
    <footer className="py-8 ">
      <div className="max-w-6xl mx-auto flex flex-col items-start">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
          <style>{`
            .social-link { color: #737373; transition: color 0.2s; }
            .social-link:hover { color: #0a0a0a; }
          `}</style>
          <div className="flex items-center space-x-8">
            {socialLinks.map((link) => {
              const IconComponent: any = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target={link.name !== "Email" ? "_blank" : undefined}
                  rel={
                    link.name !== "Email" ? "noopener noreferrer" : undefined
                  }
                  aria-label={`${link.name} profilimi ziyaret et`}
                  className="social-link"
                >
                  {link.name === "Bluesky" ? (
                    // Provided Bluesky SVG
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                      aria-hidden
                    >
                      <path d="M3.468 1.948C5.303 3.325 7.276 6.118 8 7.616c.725-1.498 2.698-4.29 4.532-5.668C13.855.955 16 .186 16 2.632c0 .489-.28 4.105-.444 4.692-.572 2.04-2.653 2.561-4.504 2.246 3.236.551 4.06 2.375 2.281 4.2-3.376 3.464-4.852-.87-5.23-1.98-.07-.204-.103-.3-.103-.218 0-.081-.033.014-.102.218-.379 1.11-1.855 5.444-5.231 1.98-1.778-1.825-.955-3.65 2.28-4.2-1.85.315-3.932-.205-4.503-2.246C.28 6.737 0 3.12 0 2.632 0 .186 2.145.955 3.468 1.948" />
                    </svg>
                  ) : (
                    <IconComponent size={28} />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
