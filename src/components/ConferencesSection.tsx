const conferences = [
  {
    title: "Nitelik Noktası: Dijital Girişimcilik ve Yazılım Ekosistemi",
    type: "Panelist",
    link: "https://www.youtube.com/watch?v=G2An1Y9PcuI&t=1s",
    role: "Yapay Zeka İçerik Üreticisi",
    topic:
      "Yapay zekanın içerik üretimi ve medya sektörüne etkileri üzerine konuştuk. Özellikle AI ile çalışmanın etik sınırları, orijinallik ve telif hakları konularında görüşlerimi paylaşarak dinleyicilerle tartıştım.",
    date: "2025",
    location: "Bilkent Teknokent, Ankara",
  },
  {
    title: "React Konf (Bursa Bilişim Topluluğu)",
    type: "Konuşmacı",
    link: "https://www.instagram.com/reel/C9sHogStHhc/",
    role: "Konuşmacı",
    topic:
      '"State Machine" başlıklı bir sunum gerçekleştirdim. Karmaşık bileşen durumlarını yönetmek için state machine konseptinin nasıl kullanılabileceğini, pratik örneklerle anlattım.',
    date: "2024",
    location: "Bursa",
  },
];

export default function ConferencesSection() {
  return (
    <section
      className="py-12 xs:py-16 sm:py-24 md:py-32 px-3 xs:px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50"
      id="conferences"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-6 xs:gap-8 sm:gap-12 md:gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-stone-700 font-black serif mb-3 xs:mb-4">
                Etkinlik
              </h2>
              <div className="h-0.5 xs:h-1 w-10 xs:w-12 sm:w-16 bg-black mb-4 xs:mb-6 sm:mb-8"></div>
              <p className="text-xs xs:text-sm sm:text-base leading-relaxed text-gray-700">
                Teknoloji ve girişimcilik ekosistemine olan tutkum, beni sadece
                kod yazmanın ötesine, bu alanlarda deneyimlerimi paylaşmaya
                itiyor.
              </p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="space-y-6 xs:space-y-8 sm:space-y-10 md:space-y-12">
              {conferences.map((event, idx) => (
                <article
                  key={idx}
                  className="border-t border-gray-300 pt-4 xs:pt-6 sm:pt-8"
                >
                  <h3 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold serif mb-3 xs:mb-4 sm:mb-6 leading-tight">
                    {event.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-4 sm:gap-6 mb-3 xs:mb-4 sm:mb-6">
                    <div>
                      <p className="text-[10px] xs:text-xs sm:text-sm uppercase tracking-wider text-gray-500 mb-1">
                        Role
                      </p>
                      <p className="text-xs xs:text-sm sm:text-base font-medium">
                        {event.type} / {event.role}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] xs:text-xs sm:text-sm uppercase tracking-wider text-gray-500 mb-1">
                        Date & Location
                      </p>
                      <p className="text-xs xs:text-sm sm:text-base font-medium">
                        {event.date} · {event.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs xs:text-sm sm:text-base leading-relaxed text-gray-700 mb-3 xs:mb-4 sm:mb-6">
                    {event.topic}
                  </p>
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[10px] xs:text-xs sm:text-sm font-medium uppercase tracking-wider border-b-2 border-black hover:border-gray-400 transition-colors duration-200"
                  >
                    Watch →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
