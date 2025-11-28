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
      className="py-32 px-8 md:px-16 lg:px-24 bg-black text-white"
      id="contact"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-16">
          <div className="col-span-12 md:col-span-6">
            <h2 className="text-4xl md:text-5xl font-black serif mb-12">
              İletişime
              <br />
              Geçelim
            </h2>
            <div className="h-1 w-24 bg-white mb-12"></div>
            <p className="text-lg leading-relaxed text-gray-300 max-w-md">
              İşbirliği yapmak ya da merhaba demek isterseniz, aşağıdaki
              kanallardan bana ulaşabilirsiniz. Genellikle 48 saat içinde dönüş
              yaparım.
            </p>
          </div>

          <div className="col-span-12 md:col-span-6">
            <div className="space-y-6">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-6 border-b border-gray-800 hover:border-white transition-colors duration-300 group"
                    aria-label={`${link.name} - yeni pencerede açılır`}
                  >
                    <div className="flex items-center gap-6">
                      <Icon className="w-6 h-6" />
                      <span className="text-xl font-medium uppercase tracking-wider">
                        {link.name}
                      </span>
                    </div>
                    <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300">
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
