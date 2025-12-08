export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 xs:pt-24 sm:pt-20 px-3 xs:px-4 sm:px-8 md:px-16 lg:px-24 texture-overlay">
      <div className="max-w-[1600px] w-full">
        <div className="grid grid-cols-12 gap-4 xs:gap-6 sm:gap-8 items-center">
          <div className="col-span-12 lg:col-span-8">
            <div className="space-y-4 xs:space-y-6 sm:space-y-8">
              <div className="border-l-2 sm:border-l-4 border-black pl-3 xs:pl-4 sm:pl-8">
                <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-black serif leading-none mb-3 xs:mb-4">
                  Özlem K.
                </h2>
                <div className="h-0.5 xs:h-1 w-16 xs:w-20 sm:w-32 bg-black mt-4 xs:mt-6 sm:mt-8"></div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <div className="space-y-3 xs:space-y-4 sm:space-y-6 lg:border-l lg:border-gray-300 lg:pl-8 mt-4 xs:mt-6 lg:mt-0">
              <p className="text-[10px] xs:text-xs sm:text-sm uppercase tracking-widest font-medium text-gray-600">
                Based in Turkey
              </p>
              <p className="text-xs xs:text-sm sm:text-base leading-relaxed text-gray-700">
                Balancing AI, life & innovation
                <br />
                Podcaster | Ethical Beauty Advocate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
