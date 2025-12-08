import profilePhoto from "../../assets/ozlemkayasar.png";
import SocialMedia from "./SocialMedia";

export default function AboutSection() {
  return (
    <section className="py-32 px-8 md:px-16 lg:px-24 bg-gray-50" id="about">
      <div className="max-w-[1600px] mx-auto mt-8">
        <div className="grid grid-cols-12 gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="sticky top-32">
              <h2 className="text-5xl md:text-5xl font-black serif mb-4 text-stone-700">
                Hakkımda
              </h2>
              <div className="h-1 w-16 bg-black mb-6"></div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="space-y-12">
              <div>
                {/* Profile image in a circle above the role heading */}

                <h3 className="text-2xl font-bold serif mb-6">
                  Balancing AI, life & innovation | Podcaster | Ethical Beauty
                  Advocate
                </h3>
                <p className="text-lg leading-relaxed text-gray-700 max-w-2xl">
                  Kod, yapay zekâ ve büyüme odaklı düşünmeyi bir araya getirerek
                  yeni fikirleri hayata geçirmeyi seviyorum. ArmonyApp’in büyüme
                  tarafında çalışıyor, Pure Glowy, Gift Mind ve kafamda sürekli
                  dönen bir sürü projeyle dijital dünyaya küçük küçük izler
                  bırakıyorum. Benim için amaç; bir fikri alıp doğru içerikler,
                  deneyler ve kullanıcı hikâyeleriyle büyütmek. Eğer sen de bir
                  şeyleri birlikte daha görünür, daha etkili ve daha “bizim”
                  yapmak istiyorsan — buradayım. Gel, büyütelim. 🌱✨
                </p>

                {/* Social icons row */}
                <SocialMedia />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
