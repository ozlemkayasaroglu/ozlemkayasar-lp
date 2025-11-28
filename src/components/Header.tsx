import logo from "../assets/logo22.png";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-900">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 py-6">
        <div className="flex items-center justify-between">
          {/* logo image - responsive and contained */}
          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="Özlem Kayasaroğlu"
              className="max-w-[180px] md:max-w-[160px] lg:max-w-[200px] h-auto object-contain"
            />
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#about"
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Hakkımda
            </a>
            <a
              href="#projects"
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Projeler
            </a>
            <a
              href="#conferences"
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Etkinlik
            </a>
            <a
              href="#contact"
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              İletişim
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
