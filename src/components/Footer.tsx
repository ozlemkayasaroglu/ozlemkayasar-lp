import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="py-6 xs:py-8 sm:py-12 bg-white">
      <div className="max-w-[1200px] mx-auto px-3 xs:px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4 xs:gap-6 md:gap-0">
        <div className="text-[10px] xs:text-xs sm:text-sm text-gray-600 text-center md:text-left">
          © {new Date().getFullYear()} Özlem Kayasaroğlu — All rights reserved.
        </div>
        <SocialMedia />
      </div>
    </footer>
  );
}
