import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="py-12 bg-white">
      <div className="max-w-[1200px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} Özlem Kayasaroğlu — All rights reserved.
        </div>
        <SocialMedia />
      </div>
    </footer>
  );
}
