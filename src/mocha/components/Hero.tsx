export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-8 md:px-16 lg:px-24 texture-overlay">
      <div className="max-w-[1600px] w-full">
        <div className="grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-8">
            <div className="space-y-8">
              <div className="border-l-4 border-black pl-8">
                <h2 className="text-6xl md:text-8xl lg:text-9xl font-black serif leading-none mb-4">
                  Frontend
                  <br />
                  Developer
                </h2>
                <div className="h-1 w-32 bg-black mt-8"></div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <div className="space-y-6 lg:border-l lg:border-gray-300 lg:pl-8">
              <p className="text-sm uppercase tracking-widest font-medium text-gray-600">
                Based in Turkey
              </p>
              <p className="text-base leading-relaxed text-gray-700">
                Etik Güzellik Savunucusu
                <br />
                Pure Glowy App Creator
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
