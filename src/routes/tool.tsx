import { createFileRoute } from "@tanstack/react-router";
import { User, Clock, MonitorPlay, CircleDollarSign, Star } from "lucide-react";

export const Route = createFileRoute("/tool")({
  component: ToolPage,
});

const toolsData = [
  {
    name: "Zero Key",
    description: "1 API Key cho tất cả",
    tag: "Có Free",
    tagColor: "bg-orange-500",
    rating: "5.0",
    users: "1230",
    time: "5p",
    difficulty: "Dễ",
    bgClass: "from-yellow-400 to-yellow-600 text-black",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center font-black text-4xl text-black drop-shadow-md p-4 text-center">
        ZERO KEY
      </div>
    )
  },
  {
    name: "Super Agent Chat",
    description: "Agent đầu tiên được thiết kế riêng để chạy mọi tool AI",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "5.0",
    users: "11M",
    time: "10Mh",
    difficulty: "Dễ",
    bgClass: "bg-[#111111]",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-[#fffbe6]">
        OI
      </div>
    )
  },
  {
    name: "Akool",
    description: "AI nhép miệng, Edit Video",
    tag: "Có Free",
    tagColor: "bg-orange-500",
    rating: "4.9",
    users: "260K",
    time: "10h20m",
    difficulty: "Dễ",
    bgClass: "bg-[#111625]",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white tracking-widest">
        AKOOL
      </div>
    )
  },
  {
    name: "Ausynclab",
    description: "AI tạo giọng đọc tiếng Việt hay nhất",
    tag: "Siêu Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.9",
    users: "678K",
    time: "10h20m",
    difficulty: "Dễ",
    bgClass: "bg-white",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-[#64748b]">
        Ausynclab
      </div>
    )
  },
  {
    name: "Replicate",
    description: "Trang Web có sẵn nhiều Model AI về hình ảnh và âm thanh.",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.5",
    users: "1.3M",
    time: "10h20m",
    difficulty: "Trung",
    bgClass: "bg-white",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-black tracking-tighter">
        Replicate
      </div>
    )
  },
  {
    name: "Make.com",
    description: "Phần mềm tự động hóa chỉ cần kéo thả",
    tag: "Có Free",
    tagColor: "bg-orange-500",
    rating: "5.0",
    users: "1M",
    time: "10h20m",
    difficulty: "Trung",
    bgClass: "bg-[#fdfdfd]",
    visualContent: (
      <div className="absolute inset-0 p-6 flex flex-col justify-center">
        <div className="text-3xl font-black text-black leading-tight">Work the way<br/>you imagine</div>
      </div>
    )
  },
  {
    name: "Revid.ai",
    description: "AI tự động edit video giá rẻ",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.9",
    users: "11M",
    time: "10Mh",
    difficulty: "Dễ",
    bgClass: "bg-[#0a0a0a]",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white">
        revid.ai
      </div>
    )
  },
  {
    name: "Metricool",
    description: "App đăng bài tự động đa nền tảng",
    tag: "Có Free",
    tagColor: "bg-orange-500",
    rating: "4.8",
    users: "3.661",
    time: "1000h",
    difficulty: "Dễ",
    bgClass: "bg-black",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-white text-8xl font-black">∞</div>
      </div>
    )
  },
  {
    name: "Tensor Art",
    description: "Trang Web có nhiều Lora để tạo ảnh thông qua API",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.5",
    users: "68K",
    time: "10h20m",
    difficulty: "Khó",
    bgClass: "bg-white",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-gray-800">
        TensorArt
      </div>
    )
  },
  {
    name: "Elevenlabs",
    description: "AI tạo giọng đọc (Có cả tiếng Anh và tiếng Việt nhưng dùng tiếng Anh sẽ hay hơn)",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.5",
    users: "69K",
    time: "10h20m",
    difficulty: "Dễ",
    bgClass: "bg-[#111111]",
    visualContent: (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-5xl font-bold text-gray-400">
        Eleven<br/>Labs
      </div>
    )
  },
  {
    name: "Ladi Flow",
    description: "Tạo quy trình tự động với những app Việt Nam thông dụng, không cần code",
    tag: "Giá Rẻ",
    tagColor: "bg-orange-500",
    rating: "4.8",
    users: "2.555",
    time: "10h20m",
    difficulty: "Dễ",
    bgClass: "bg-white",
    visualContent: (
      <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-blue-600">
        ladiflow
      </div>
    )
  }
];

function ToolPage() {
  return (
    <div className="w-full bg-[#fcfcfc] min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-16 px-4">
          Tất Cả Những Tool Tui Đã Test Và Đang Dùng (Link Affiliate)
        </h1>

        <div className="flex flex-wrap justify-center gap-8">
          {toolsData.map((tool, idx) => (
            <div 
              key={idx} 
              className="w-full sm:w-[340px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
            >
              {/* Image Header Area */}
              <div className={`relative h-56 w-full ${tool.bgClass} bg-gradient-to-br flex-shrink-0`}>
                {tool.visualContent}
                
                {/* Overlays */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className={`${tool.tagColor} text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm`}>
                    <CircleDollarSign className="w-3.5 h-3.5" />
                    {tool.tag}
                  </div>
                  <div className="flex items-center gap-1 text-white text-sm font-bold drop-shadow-md">
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    {tool.rating}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{tool.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                  {tool.description}
                </p>
                
                <hr className="border-gray-100 mb-4" />
                
                {/* Stats Footer */}
                <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span>{tool.users}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{tool.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MonitorPlay className="w-4 h-4" />
                    <span>{tool.difficulty}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
