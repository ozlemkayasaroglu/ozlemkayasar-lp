import { Github, Linkedin, Mail, BookOpen } from "lucide-react";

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
    name: "YouTube",
    icon: BookOpen,
    url: "https://www.youtube.com/@ozlemkayasaroglu",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:ozlemkayasaroglu@gmail.com",
  },
];

export default function ContactSection() {
  return (
    <section
      className="py-12 xs:py-16 sm:py-24 md:py-32 px-3 xs:px-4 sm:px-8 md:px-16 lg:px-24 bg-black text-white"
      id="contact"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-6 xs:gap-8 sm:gap-12 md:gap-16">
          <div className="col-span-12 md:col-span-6">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black serif mb-6 xs:mb-8 sm:mb-12">
              İletişime
              <br />
              Geçelim
            </h2>
            <div className="h-0.5 xs:h-1 w-12 xs:w-16 sm:w-24 bg-white mb-6 xs:mb-8 sm:mb-12"></div>
            <p className="text-sm xs:text-base sm:text-lg leading-relaxed text-gray-300 max-w-md">
              İşbirliği yapmak ya da merhaba demek isterseniz, aşağıdaki
              kanallardan bana ulaşabilirsiniz. Genellikle 48 saat içinde dönüş
              yaparım.
            </p>
          </div>

          <div className="col-span-12 md:col-span-6">
            <div className="space-y-3 xs:space-y-4 sm:space-y-6">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 xs:py-4 sm:py-6 border-b border-gray-800 hover:border-white transition-colors duration-300 group"
                    aria-label={`${link.name} - yeni pencerede açılır`}
                  >
                    <div className="flex items-center gap-3 xs:gap-4 sm:gap-6">
                      <Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
                      <span className="text-sm xs:text-base sm:text-lg md:text-xl font-medium uppercase tracking-wider">
                        {link.name}
                      </span>
                    </div>
                    <span className="text-lg xs:text-xl sm:text-2xl group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
