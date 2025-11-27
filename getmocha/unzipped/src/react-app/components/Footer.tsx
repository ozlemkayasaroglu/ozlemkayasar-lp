export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-gray-900">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-500">
              © {currentYear} Özlem Kayasaroğlu
            </p>
          </div>
          <div className="flex gap-8">
            <a 
              href="#about" 
              className="text-sm uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200"
            >
              About
            </a>
            <a 
              href="#projects" 
              className="text-sm uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200"
            >
              Projects
            </a>
            <a 
              href="#conferences" 
              className="text-sm uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200"
            >
              Conferences
            </a>
            <a 
              href="#contact" 
              className="text-sm uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
