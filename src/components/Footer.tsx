import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="max-w-md">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="text-orange-500">
                <Zap className="w-6 h-6 fill-orange-500" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Alan Academy
              </span>
            </Link>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Chiến lược ứng dụng trí tuệ nhân tạo tạo ra giá trị thật
            </p>
            <div className="flex items-center gap-4 text-blue-500">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Facebook className="w-5 h-5 fill-current" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity text-pink-500">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity text-black">
                {/* TikTok placeholder icon */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                </svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity text-red-500">
                <Youtube className="w-5 h-5 fill-current" />
              </a>
            </div>
          </div>

          {/* Links & Email */}
          <div className="flex flex-col md:items-end">
            <h3 className="font-semibold text-gray-900 mb-4">Thông tin</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-600 mb-6 md:items-end">
              <Link to="/" className="hover:text-orange-500 transition-colors">
                Cộng Đồng
              </Link>
              <Link to="/" className="hover:text-orange-500 transition-colors">
                Tool
              </Link>
              <Link to="/" className="hover:text-orange-500 transition-colors">
                Khóa Học
              </Link>
            </div>
            <div className="flex w-full max-w-[280px]">
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© Business International Ltd. 2023</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-gray-600 transition-colors">Policy</a>
            <span>English / Vietnamese</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
