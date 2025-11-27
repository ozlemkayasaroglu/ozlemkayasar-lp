export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-900">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-black tracking-tight serif">
            ÖZLEM KAYASAROĞLU
          </h1>
          <nav className="hidden md:flex gap-8">
            <a 
              href="#about" 
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              About
            </a>
            <a 
              href="#projects" 
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Projects
            </a>
            <a 
              href="#conferences" 
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Conferences
            </a>
            <a 
              href="#contact" 
              className="text-sm font-medium tracking-wide uppercase hover:opacity-50 transition-opacity duration-200"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
