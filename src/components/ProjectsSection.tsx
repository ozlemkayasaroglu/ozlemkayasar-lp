import { useState } from "react";

type ProjectItem = {
  title: string;
  link: string | null;
  description: string;
  status?: string;
  approach?: string;
  platforms?: string[];
};

type ProjectSection = {
  category: string;
  items: ProjectItem[];
};

const projects: ProjectSection[] = [
  {
    category: "Web Uygulamaları",
    items: [
      {
        title: "Truth or Dare | Vibe Coding",
        link: "https://truth-or-dare-gaming.netlify.app/",
        description:
          "Eğlenceyi ve anlık kodlama ilhamını (vibe coding) seven biri olarak tasarladığım, modern ve interaktif bir Truth or Dare oyunu.",
      },
      {
        title: "Pure Glowy | Landing Page",
        link: "https://pureglowy.app",
        description:
          "Tutkulu bir girişimim olan Pure Glowy'nin resmi ana sayfası. Sürdürülebilir ve etik güzellik anlayışını temiz, estetik ve kullanıcı dostu bir arayüzle dünyaya duyuruyor.",
      },
      {
        title: "Star Wars Quiz | Vibe Coding",
        link: "https://darkside-sw.netlify.app/",
        description:
          "Karanlık Taraf'ın gücüne inananlar için yapılmış eğlenceli bir Star Wars bilgi yarışması.",
      },
      {
        title: "LOTR Quiz | Vibe Coding",
        link: "https://lotrmiddleearth.vercel.app/",
        description:
          "Orta Dünya'nın sadık bir hayranı olarak, diğer Tolkien severleri test etmek için tasarladığım bir başka eğlenceli quiz uygulaması.",
      },
      {
        title: "Tune Rush (90's Version) | Forked Project",
        link: "https://tune-rush-90-s-version.vercel.app/",
        description:
          "Orijinal Tune Rush projesinden ilham alarak, 90'ların unutulmaz şarkılarını içerecek şekilde uyarladığım bir müzik tahmin oyunu.",
      },
    ],
  },
  {
    category: "Mobil Uygulamalar",
    items: [
      {
        title: "Armony App (Android)",
        link: null,
        description:
          "Müzisyenler, söz yazarları, prodüktörler ve müzik tutkunları için tasarlanmış bir iş birliği platformu.",
        status: "⌛ Geliştirme Aşamasında",
      },
      {
        title: "Pure Glowy App (Android & iOS)",
        link: null,
        description:
          "Sürdürülebilir ve bilinçli güzellik topluluğunu bir araya getirmeyi amaçlayan, etik güzellik platformum Pure Glowy'nin mobil uygulaması.",
        status: "⌛ Geliştirme Aşamasında",
      },
    ],
  },
  {
    category: "YouTube & Topluluk",
    items: [
      {
        title: "Code Review Serisi",
        link: "https://www.youtube.com/playlist?list=PLvsZABeEsC5AWRrJzgHRIa-Chs75gni56",
        description:
          "Junior yazılımcıların gerçek dünyadaki projelerini ve kodlarını, sektörden senior yazılımcılarla birlikte incelediğimiz bir yayın serisi.",
        approach:
          "Kod review'larını yaparken sadece syntax hatalarına değil, clean code principles, architecture, scalability ve best practices konularına da odaklanıyoruz.",
      },
    ],
  },
  {
    category: "Podcast",
    items: [
      {
        title: "Yapay Zeka ve...",
        link: "https://www.youtube.com/watch?v=m_7p3eLbnWY&list=PLvsZABeEsC5B8CdisgryovtTomSWlKC2X",
        description:
          "Yapay zekanın sadece kod ve algoritmalardan ibaret olmadığını, insanlığın geleceğini şekillendiren bir güç olduğunu araştırdığım bir podcast serisi.",
        approach:
          "Her bölümde, bu devrimsel teknolojinin hayatımızın farklı bir alanına nasıl nüfuz ettiğini ve bizi nasıl dönüştüreceğini anlamaya çalışıyorum.",
        platforms: ["Spotify", "Apple Podcasts", "YouTube"],
      },
      {
        title: "Neon Ofis",
        link: "https://www.youtube.com/watch?v=m_7p3eLbnWY&list=PLvsZABeEsC5B8CdisgryovtTomSWlKC2X",
        description:
          "Neon Ofis, Japon animesi Neon Genesis Evangelion’dan yola çıkarak modern iş hayatının karanlık labirentlerine iniyor. Bu seride karakterlerin iç çatışmaları, yöneticilerin karar süreçleri ve organizasyonun gizli dinamikleri üzerinden; liderlik, stres, onay ihtiyacı, ve insan psikolojisinin kurumsal versiyonları konuşuluyor.",
        approach:
          "Psikolojiyle animeyi, kurumsal dünya ile içsel yolculuğu buluşturan bir sesli deneyim sunuyorum.",
        platforms: ["Spotify", "Apple Podcasts", "YouTube"],
      },
    ],
  },
  {
    category: "Blog Yazıları",
    items: [
      {
        title: "⏰gitFlow Saati👌🏻",
        link: "https://medium.com/bursa-bili%C5%9Fim-toplulu%C4%9Fu/gitflow-saati-05981e3f422e",
        description:
          "GitFlow, yazılım geliştirme süreçlerini düzenlemek için kullanılan, ana (master/develop) ve destekleyici (feature/release/hotfix) dallarıyla yapılandırılmış bir iş akışı modelidir.",
      },
      {
        title: "Kapışma: FetchApi ⚔️ useSWR",
        link: "https://medium.com/bursa-bili%C5%9Fim-toplulu%C4%9Fu/kap%C4%B1%C5%9Fma-fetchapi-%EF%B8%8F-useswr-c063b092ab34",
        description:
          "Next.js'te veri çekme işlemlerinde useSWR ile Fetch API karşılaştırması: hangisi daha temiz, esnek ve sürdürülebilir?",
      },
      {
        title: "🫣 React Hook Form ile Form Validasyonu Nasıl Yapılır🧞‍♀️",
        link: "https://medium.com/bursa-bili%C5%9Fim-toplulu%C4%9Fu/react-hook-form-ile-form-validasyonu-nas%C4%B1l-yap%C4%B1l%C4%B1r-%EF%B8%8F-dc1d43ee2e31",
        description:
          "React-Hook Form ile telefon ve e-posta validasyonu: Next.js'te nasıl daha az kodla daha etkili form doğrulama yapılır?",
      },
    ],
  },
];

const categoryTabs = [
  { key: "Web Uygulamaları", label: "Web" },
  { key: "Mobil Uygulamalar", label: "Mobile" },
  { key: "YouTube & Topluluk", label: "YouTube" },
  { key: "Podcast", label: "Podcast" },
  { key: "Blog Yazıları", label: "Writing" },
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState(categoryTabs[0].key);
  const activeSection = projects.find(
    (section) => section.category === activeTab
  );

  return (
    <section
      className="py-12 xs:py-16 sm:py-24 md:py-32 px-3 xs:px-4 sm:px-8 md:px-16 lg:px-24 bg-white"
      id="projects"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-6 xs:gap-8 sm:gap-12 md:gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-stone-700 font-black serif mb-4 xs:mb-6 sm:mb-8">
                Projeler
              </h2>
              <div className="h-0.5 xs:h-1 w-10 xs:w-12 sm:w-16 bg-black mb-6 xs:mb-8 sm:mb-12"></div>
              <div className="space-y-2 overflow-x-auto md:overflow-x-visible -mx-3 xs:-mx-4 sm:mx-0 px-3 xs:px-4 sm:px-0">
                <div className="flex md:flex-col gap-2 pb-2 md:pb-0 min-w-max md:min-w-0">
                  {categoryTabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`whitespace-nowrap md:w-full text-left px-2.5 xs:px-3 sm:px-4 py-1.5 xs:py-2 sm:py-3 text-[10px] xs:text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
                        activeTab === tab.key
                          ? "bg-stone-800 text-white font-bold"
                          : "bg-transparent text-gray-600 hover:bg-gray-100 font-medium"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            {activeSection && (
              <div className="space-y-8 xs:space-y-10 sm:space-y-12 md:space-y-16">
                {activeSection.items.map((item, idx) => (
                  <article
                    key={idx}
                    className="border-l-2 border-black pl-3 xs:pl-4 sm:pl-6 md:pl-8 hover:border-gray-400 transition-colors duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 xs:mb-3 sm:mb-4 gap-1.5 xs:gap-2">
                      <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold serif flex-1 leading-tight">
                        {item.title}
                      </h3>
                      {item.status && (
                        <span className="text-[10px] xs:text-xs uppercase tracking-wider text-gray-500">
                          {item.status}
                        </span>
                      )}
                    </div>
                    <p className="text-xs xs:text-sm sm:text-base leading-relaxed text-gray-700 mb-2 xs:mb-3 sm:mb-4">
                      {item.description}
                    </p>
                    {item.approach && (
                      <p className="text-[11px] xs:text-xs sm:text-sm leading-relaxed text-gray-600 mb-2 xs:mb-3 sm:mb-4">
                        <span className="font-semibold">Yaklaşım:</span>{" "}
                        {item.approach}
                      </p>
                    )}
                    {item.platforms && (
                      <p className="text-[11px] xs:text-xs sm:text-sm text-gray-600 mb-2 xs:mb-3 sm:mb-4">
                        <span className="font-semibold">Platformlar:</span>{" "}
                        {item.platforms.join(", ")}
                      </p>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[10px] xs:text-xs sm:text-sm font-medium uppercase tracking-wider border-b-2 border-black hover:border-gray-400 transition-colors duration-200"
                      >
                        View Project →
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
