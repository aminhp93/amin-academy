import { createFileRoute } from "@tanstack/react-router";
import { MonitorPlay, Sun, User, Clock, Tag } from "lucide-react";

export const Route = createFileRoute("/khoa-hoc")({
  component: KhoaHocPage,
});

function KhoaHocPage() {
  const courses = [
    {
      title: "AI Marketing Thực Chiến - Cho\nNgười Chưa Biết Gì",
      description: "Giáo trình tìm hiểu AI từ A - Z. Cách ứng dụng AI để tạo ra những Video những Model...",
      instructor: "Huỳnh Lê Thanh Điền",
      duration: "4.7h",
      price: "15,000,000đ",
      bgClass: "from-[#ff6b35] via-[#ff8c42] to-[#ffb347]",
      titleOverlay: "AI MARKETING\nTHỰC CHIẾN"
    },
    {
      title: "AI Operating System - Dành cho\nchủ doanh nghiệp",
      description: "Hệ điều hành AI, ứng dụng toàn diện cho công việc của bạn. Không phải những mẹo...",
      instructor: "Huỳnh Lê Thanh Điền",
      duration: "1.3h",
      price: "48,868,000đ",
      bgClass: "from-[#2b1910] via-[#8b4513] to-[#cd853f]",
      titleOverlay: "AIOS\nAI OPERATING\nSYSTEM\nDành Cho Chủ Doanh Nghiệp",
      overlaySmall: true
    },
    {
      title: "Kinh doanh nhạc số AI",
      description: "Cách trở thành 1 ca sĩ chỉ bằng những công cụ AI",
      instructor: "Huỳnh Lê Thanh Điền",
      duration: "1.1h",
      price: "5,000,000đ",
      bgClass: "from-[#3e2723] via-[#5d4037] to-[#8d6e63]",
      titleOverlay: "CA SĨ\nAI",
      imgUrl: "https://images.unsplash.com/photo-1516280440502-8610eb675241?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Make - tạo quy trình tự động cơ\nbản cho người chưa biết gì",
      description: "Tất tần tật mọi thứ về make.com, 1 công cụ thiết kế quy trình tự động kết hợp AI vô cùn...",
      instructor: "Huỳnh Lê Thanh Điền",
      duration: "2.5h",
      price: "20,000,000đ",
      bgClass: "from-[#fff0f5] via-[#ffe4e1] to-[#ffb6c1]",
      titleOverlay: "make\nEASY",
      titleColor: "text-black"
    }
  ];

  return (
    <div className="flex w-full min-h-screen bg-[#fafafa]">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col sticky top-0 h-screen shrink-0">
        <div className="p-6">
          <div className="text-xl font-black text-orange-500 tracking-wider mb-8 uppercase">
            Alan Academy
          </div>
          
          <nav className="flex flex-col gap-2">
            <a href="#" className="flex items-center gap-3 bg-[#fff8f3] text-orange-600 px-4 py-3 rounded-lg font-medium">
              <div className="bg-orange-100 p-1.5 rounded-md">
                 <MonitorPlay className="w-5 h-5" />
              </div>
              Các khoá học
            </a>
          </nav>
        </div>
        
        <div className="mt-auto p-6">
          <div className="flex items-center gap-3 text-gray-500 font-medium text-sm">
            <div className="w-10 h-6 bg-orange-300 rounded-full flex items-center p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
            Light Mode
            <Sun className="w-5 h-5 ml-auto text-orange-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-end px-8 shrink-0">
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-md font-semibold text-orange-500 border-2 border-orange-200 hover:bg-orange-50 transition-colors">
              Đăng ký tài khoản
            </button>
            <button className="px-6 py-2 rounded-md font-semibold text-white bg-orange-500 hover:bg-orange-600 transition-colors">
              Đăng nhập
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Các khóa học</h1>
          
          {/* Filters */}
          <div className="flex gap-3 mb-8">
            <button className="bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-medium">
              Tất cả khóa học
            </button>
            <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50">
              Ai thủ công
            </button>
            <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50">
              AI Automation
            </button>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, idx) => (
              <div key={idx} className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer h-[420px] shadow-sm hover:shadow-lg transition-all">
                
                {/* Background / Image */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.bgClass}`}></div>
                {course.imgUrl && (
                  <img src={course.imgUrl} className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" alt="" />
                )}
                
                {/* Visual Overlay Graphic Content (Top half) */}
                <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center pb-32">
                   {course.titleOverlay.includes('AIOS') ? (
                      <div>
                        <div className="text-orange-200 tracking-widest text-sm mb-2">AIOS</div>
                        <h2 className={`font-black text-white text-3xl leading-none mb-4 uppercase drop-shadow-md`}>AI OPERATING<br/>SYSTEM</h2>
                        <p className="text-orange-100 italic text-sm">Dành Cho Chủ Doanh Nghiệp</p>
                      </div>
                   ) : course.titleOverlay.includes('make') ? (
                      <div>
                         <div className="flex items-center justify-center text-5xl font-black mb-2 text-black tracking-tighter">
                           <span className="text-purple-600 mr-1">/</span><span className="text-purple-600 mr-1">/</span> make
                         </div>
                         <h2 className="font-black text-black text-5xl uppercase tracking-widest">EASY</h2>
                      </div>
                   ) : (
                      <h2 className={`font-black ${course.titleColor || 'text-white'} text-4xl leading-none uppercase drop-shadow-md`}>
                        {course.titleOverlay}
                      </h2>
                   )}
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-0 left-0 right-0 h-[220px] bg-gradient-to-t from-orange-600 via-orange-500/90 to-transparent p-6 flex flex-col justify-end text-white z-10">
                  <h3 className="font-bold text-lg leading-tight mb-2 whitespace-pre-line drop-shadow-sm">{course.title}</h3>
                  <p className="text-white/90 text-xs line-clamp-2 mb-4 leading-relaxed">{course.description}</p>
                  
                  <div className="flex items-center justify-between text-xs font-medium text-white/90 mt-auto pt-2 border-t border-white/20">
                    <div className="flex items-center gap-1.5 truncate mr-2">
                      <User className="w-3.5 h-3.5" />
                      <span className="truncate">{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-xs font-medium text-white mt-2">
                     <Tag className="w-3.5 h-3.5" />
                     <span>{course.price}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </main>

    </div>
  );
}
