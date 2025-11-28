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
      className="py-32 px-8 md:px-16 lg:px-24 bg-gray-50"
      id="conferences"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="sticky top-32">
              <h2 className="text-5xl text-stone-700 md:text-5xl font-black serif mb-4">
                Etkinlik
              </h2>
              <div className="h-1 w-16 bg-black mb-8"></div>
              <p className="text-base leading-relaxed text-gray-700">
                Teknoloji ve girişimcilik ekosistemine olan tutkum, beni sadece
                kod yazmanın ötesine, bu alanlarda deneyimlerimi paylaşmaya
                itiyor.
              </p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="space-y-12">
              {conferences.map((event, idx) => (
                <article key={idx} className="border-t border-gray-300 pt-8">
                  <h3 className="text-3xl font-bold serif mb-6">
                    {event.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">
                        Role
                      </p>
                      <p className="text-base font-medium">
                        {event.type} / {event.role}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">
                        Date & Location
                      </p>
                      <p className="text-base font-medium">
                        {event.date} · {event.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-base leading-relaxed text-gray-700 mb-6">
                    {event.topic}
                  </p>
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium uppercase tracking-wider border-b-2 border-black hover:border-gray-400 transition-colors duration-200"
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
