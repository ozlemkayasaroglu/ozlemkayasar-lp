import SocialMedia from "./SocialMedia";

export default function AboutSection() {
  return (
    <section
      className="py-12 xs:py-16 sm:py-24 md:py-32 px-3 xs:px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50"
      id="about"
    >
      <div className="max-w-[1600px] mx-auto mt-3 xs:mt-4 sm:mt-8">
        <div className="grid grid-cols-12 gap-6 xs:gap-8 sm:gap-12 md:gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black serif mb-3 xs:mb-4 text-stone-700">
                Hakkımda
              </h2>
              <div className="h-0.5 xs:h-1 w-10 xs:w-12 sm:w-16 bg-black mb-4 xs:mb-6"></div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="space-y-6 xs:space-y-8 sm:space-y-12">
              <div>
                <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold serif mb-3 xs:mb-4 sm:mb-6 leading-tight">
                  Balancing AI, life & innovation | Podcaster | Ethical Beauty
                  Advocate
                </h3>
                <p className="text-sm xs:text-base sm:text-lg leading-relaxed text-gray-700 max-w-2xl">
                  Kod, yapay zekâ ve büyüme odaklı düşünmeyi bir araya getirerek
                  yeni fikirleri hayata geçirmeyi seviyorum. ArmonyApp'in büyüme
                  tarafında çalışıyor, Pure Glowy, Gift Mind ve kafamda sürekli
                  dönen bir sürü projeyle dijital dünyaya küçük küçük izler
                  bırakıyorum. Benim için amaç; bir fikri alıp doğru içerikler,
                  deneyler ve kullanıcı hikâyeleriyle büyütmek. Eğer sen de bir
                  şeyleri birlikte daha görünür, daha etkili ve daha "bizim"
                  yapmak istiyorsan — buradayım. Gel, büyütelim. 🌱✨
                </p>

                <SocialMedia />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
