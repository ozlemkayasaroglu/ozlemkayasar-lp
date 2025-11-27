export default function AboutSection() {
  return (
    <section className="py-32 px-8 md:px-16 lg:px-24 bg-gray-50" id="about">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-12 gap-16">
          <div className="col-span-12 md:col-span-4">
            <div className="sticky top-32">
              <h2 className="text-5xl md:text-6xl font-black serif mb-4">
                About
              </h2>
              <div className="h-1 w-16 bg-black"></div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold serif mb-6">
                  Frontend Developer & Etik Güzellik Savunucusu
                </h3>
                <p className="text-lg leading-relaxed text-gray-700 max-w-2xl">
                  Kod, yapay zeka ve sürdürülebilir güzellik tutkusu ile dünyaya pozitif bir iz bırakmak için çalışıyorum. Pure Glowy App'in yaratıcısıyım. Gelin, bu doğallığı ve farkındalığı birlikte büyütelim!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
