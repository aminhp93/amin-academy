import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, PlayCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full bg-gray-50 flex justify-center py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Placeholder for the large complex banner graphic */}
          <div className="w-full aspect-[2/1] bg-gradient-to-r from-[#ffe4d6] to-[#fff3ed] rounded-2xl overflow-hidden relative shadow-sm border border-orange-100 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-black text-red-600 mb-4 tracking-tight">
                XÂY KÊNH VỚI AI
                <br />
                TỰ ĐỘNG 300%
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                (Hero Banner Graphic Placeholder)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Cộng đồng nơi tạo ra<br />những nhân công AI
              </h2>
              <p className="text-gray-600 mb-8 text-sm">
                Tìm hiểu thêm Alan Academy - Nơi đào tạo giáo dục số #1 về AI
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Truy cập không giới hạn kho Workflow của Alan Academy, ở mọi nơi và mọi lúc</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Tuyển tập những nhân công AI hiệu quả nhất</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Đồng hành cùng trí tưởng tượng của bạn, giúp bạn tạo ra trợ lý AI từ bất cứ ngành nghề gì</p>
                </div>
              </div>

              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-semibold transition-colors text-sm">
                Xem Cộng Đồng
              </button>
            </div>
            
            {/* Video Thumbnail Placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-gray-900 group cursor-pointer shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent"></div>
              <img 
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Cách thoát khỏi bế tắc cuộc sống" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <PlayCircle className="w-10 h-10 text-white fill-white/80" />
                </div>
              </div>
              <div className="absolute top-6 left-6 right-6">
                 <h3 className="text-2xl font-black text-white uppercase tracking-wider drop-shadow-lg">Cách thoát khỏi<br/>bế tắc<br/><span className="text-blue-300">cuộc sống</span></h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Video Thumbnail Placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-red-600 group cursor-pointer shadow-lg order-2 md:order-1">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-3xl font-black text-white uppercase mb-4 drop-shadow-lg tracking-widest">Xây Kênh Với AI</h3>
                <div className="bg-black/80 px-4 py-1 rounded text-white font-bold mb-8"># PHẦN 24</div>
                <div className="flex gap-8 items-center justify-center w-full">
                   <div className="w-24 h-40 bg-gray-100 rounded-lg shadow-inner border-4 border-gray-800 relative">
                     {/* Phone mockup placeholder */}
                     <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-300 rounded-full"></div>
                     <div className="absolute inset-2 top-6 bg-blue-100 rounded flex items-center justify-center text-xs font-bold text-gray-500">VIDEO</div>
                   </div>
                   <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center z-10">
                     <PlayCircle className="w-8 h-8 text-white fill-white" />
                   </div>
                   <div className="w-24 h-40 bg-gray-100 rounded-lg shadow-inner border-4 border-gray-800 relative">
                     <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-300 rounded-full"></div>
                     <div className="absolute inset-2 top-6 bg-red-100 rounded flex items-center justify-center text-xs font-bold text-gray-500">VIDEO</div>
                   </div>
                </div>
              </div>
            </div>

            <div className="max-w-xl order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Khóa học AI từ cơ bản<br />đến nâng cao
              </h2>
              <p className="text-gray-600 mb-8 text-sm">
                Tìm hiểu thêm Alan Academy - Nơi đào tạo giáo dục số #1 về AI
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Dễ dàng truy cập vào bộ Video học tập của Alan mọi lúc, mọi nơi, trên mọi thiết bị.</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Tuyển tập những kiến thức từ cơ bản đến nâng cao.</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">Làm chủ công nghệ AI, áp dụng cho mọi ngành nghề</p>
                </div>
              </div>

              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-semibold transition-colors text-sm">
                Xem Khóa Học
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-[#fff8f3] rounded-3xl p-12 md:p-16 text-center shadow-sm">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tư vấn 1 - 1 tạo Quy Trình<br />Tự Động Cá Nhân Hóa
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto text-sm">
              Nếu bạn gặp khó khăn trong việc tự xây dựng một quy trình tự động theo mong muốn, hãy liên hệ ngay với mình để được hỗ trợ.
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-md font-semibold transition-colors text-sm w-full md:w-auto">
              Nhắn tin ngay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
