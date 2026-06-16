import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-orange-500">
            <Zap className="w-8 h-8 fill-orange-500" />
          </div>
          <span className="text-2xl font-bold text-gray-900">
            Alan Academy
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/tool"
            className="text-gray-600 hover:text-orange-500 font-medium transition-colors"
          >
            AI Tool
          </Link>
          <Link
            to="/pricing"
            className="text-gray-600 hover:text-orange-500 font-medium transition-colors"
          >
            Cộng Đồng
          </Link>
          <Link
            to="/khoa-hoc"
            className="text-gray-600 hover:text-orange-500 font-medium transition-colors"
          >
            Khóa Học
          </Link>
        </nav>

        <div className="flex items-center">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2.5 rounded-md font-semibold transition-colors">
            Tư Vấn
          </button>
        </div>
      </div>
    </header>
  );
}
