import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Gift, ArrowDown, User, Award, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Top Community Section */}
      <section className="w-full flex justify-center py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-[#fff8f3] rounded-xl p-8 flex flex-col items-center text-center shadow-sm">
            <div className="w-16 h-16 bg-teal-500 rounded-full mb-4 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
               {/* Profile Image Placeholder */}
               <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-1">ALAN.ACADEMY</h1>
            <p className="text-gray-500 text-sm mb-6">3,590 Members • From 40/month</p>
            
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2.5 rounded-full font-semibold transition-colors mb-4 w-full max-w-[250px]">
              Go to community
            </button>
            
            <p className="text-xs text-gray-900 font-medium">Bật VPN nếu không vào được cộng đồng</p>
            <p className="text-xs text-gray-500">(Đề xuất dùng App <a href="#" className="text-blue-500 hover:underline">1.1.1.1</a>)</p>
          </div>
        </div>
      </section>

      {/* Gifts Section */}
      <section className="w-full py-12 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quà tặng cho thành viên gói<br/>"Năm"</h2>
          <p className="text-gray-500 text-sm">Đăng ký gói Năm, sẽ được hưởng độc quyền những ưu đãi</p>
        </div>

        <div className="container mx-auto px-4 max-w-4xl relative">
          {/* Horizontal connecting line */}
          <div className="hidden md:block absolute top-[90px] left-24 right-24 h-0.5 bg-orange-500 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {[
              { title: "Kho Workflow", value: "100tr vnd" },
              { title: "Khóa học AI", value: "20tr vnd" },
              { title: "Template Video\nAI thiết kế riêng", value: "15tr vnd" },
              { title: "Group VIP", value: "1tr vnd" }
            ].map((gift, idx) => (
              <div key={idx} className="flex flex-col items-center bg-white">
                <h3 className="font-semibold text-gray-900 text-center mb-4 min-h-[48px] whitespace-pre-line">{gift.title}</h3>
                <div className="w-16 h-16 text-orange-500 mb-4 bg-white z-10">
                  <Gift className="w-full h-full stroke-[1.5]" />
                </div>
                <div className="text-gray-600 text-sm mb-2">{gift.value}</div>
                <ArrowDown className="w-6 h-6 text-orange-400 mb-2" />
                <div className="text-gray-500 text-sm">Miễn phí</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="w-full py-12 flex justify-center">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 items-stretch relative">
            
            {/* Tag Đề xuất */}
            <div className="absolute -top-4 left-12 z-20 hidden md:block">
               <div className="bg-orange-500 text-white text-sm font-bold px-6 py-2 rounded-full shadow-md">Đề xuất</div>
            </div>

            {/* Monthly Plan */}
            <div className="bg-[#fff8f3] rounded-2xl p-8 border border-transparent shadow-sm flex flex-col relative pt-12">
               {/* Mobile badge */}
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 md:hidden">
                 <div className="bg-orange-500 text-white text-sm font-bold px-6 py-2 rounded-full shadow-md">Đề xuất</div>
               </div>

              <div className="flex justify-between items-start mb-8">
                <h3 className="font-bold text-gray-900 text-lg">Gói Thành Viên</h3>
                <div className="text-right">
                  <div className="text-3xl font-black text-red-600">1.000.000</div>
                  <div className="text-gray-500 text-xs">VND/người/tháng</div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">TÍNH NĂNG</h4>
                <p className="text-gray-500 text-xs mb-6">Tặng toàn bộ quy trình AI tự động</p>
                
                <ul className="space-y-4 text-sm text-gray-600 grid grid-cols-1 gap-y-4">
                  {[
                    "Mở khóa truy cập toàn bộ kho Workflow AI.",
                    "Tham gia group Zalo kín.",
                    "Thông báo khi có bài viết mới.",
                    "Tham gia miễn phí các buổi Workshop về AI.",
                    "Hỗ trợ tối đa cho thành viên.",
                    "Tự động gia hạn, có thể hủy đăng ký bất cứ lúc nào."
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors">
                  Đăng ký ngay
                </button>
              </div>
            </div>

            {/* Yearly Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-900 shadow-sm flex flex-col pt-12">
              <div className="flex justify-between items-start mb-8">
                <h3 className="font-bold text-gray-900 text-lg">Gói Thành Viên</h3>
                <div className="text-right">
                  <div className="text-3xl font-black text-gray-900">10.000.000</div>
                  <div className="text-gray-500 text-xs">VND/người/năm</div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">TÍNH NĂNG</h4>
                <p className="text-gray-500 text-xs mb-6">Tặng toàn bộ khóa học của Alan Academy</p>
                
                <ul className="space-y-4 text-sm text-gray-600 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Mở khóa truy cập toàn bộ kho Workflow AI.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span><span className="font-bold text-gray-900">Được mở khóa trọn bộ khóa học AI & AI Automation trị giá 40.000.000đ</span></span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Tham gia group Zalo kín.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Hỗ trợ tối đa cho thành viên.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Thông báo khi có bài viết mới.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Tự động gia hạn, có thể hủy đăng ký bất cứ lúc nào.</span>
                  </li>
                  <li className="flex gap-3 md:col-span-2">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>Tham gia miễn phí các buổi Workshop về AI.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors">
                  Đăng ký ngay
                </button>
              </div>
            </div>

          </div>

          <div className="text-center mt-6 text-gray-500 text-sm">
            hoặc
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="w-full py-16 bg-[#fff8f3]">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12">Mục tiêu hướng đến</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            
            <div className="flex items-center gap-6 bg-white py-4 px-8 rounded-2xl shadow-sm min-w-[280px]">
              <div className="w-16 h-16 rounded-full border border-orange-200 flex items-center justify-center bg-white text-orange-500">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">30,000+</div>
                <div className="text-xs text-gray-600">Khóa học đặc biệt</div>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-white py-4 px-8 rounded-2xl shadow-sm min-w-[280px]">
              <div className="w-16 h-16 rounded-full border border-orange-200 flex items-center justify-center bg-white text-orange-500">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">200,000+</div>
                <div className="text-xs text-gray-600">Thành Viên</div>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-white py-4 px-8 rounded-2xl shadow-sm min-w-[280px]">
              <div className="w-16 h-16 rounded-full border border-orange-200 flex items-center justify-center bg-white text-orange-500">
                <User className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">6,000+</div>
                <div className="text-xs text-gray-600">Nhân công AI</div>
              </div>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
}
