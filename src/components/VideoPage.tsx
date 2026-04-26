import { PlayCircle } from 'lucide-react';

export default function VideoPage() {
  return (
    <div className="bg-white py-12 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-6xl font-light text-gray-400 mb-12 text-center tracking-[0.2em]">影片</h1>
        
        <div className="bg-black aspect-video shadow-2xl rounded-md relative group flex items-center justify-center overflow-hidden">
          {/* Placeholder for Video Player */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">印度紀實：靈魂的流浪</h2>
            <p className="text-gray-300 opacity-80 group-hover:opacity-100 transition-opacity">德里 - 瓦拉納西 | 2024</p>
          </div>
          
          <button className="transform group-hover:scale-110 transition-transform duration-300">
            <PlayCircle size={100} className="text-white/80 hover:text-white" />
          </button>
          
          {/* Mock thumbnail */}
          <div className="absolute inset-0 z-[-1] opacity-50 bg-[#1a1a1a]">
             <img 
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop" 
              alt="Thumbnail" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 space-y-10">
          <div className="border-b pb-8">
            <h3 className="text-2xl font-bold mb-4">幕後製作</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              這支影片記錄了九人在印度極限環境下的真實反應。從在擁擠的二等車廂中尋求方寸立足之地，到在恆河邊洗滌身心的震撼瞬間，每一幕都是在極低預算下，用行動換來的靈魂紀錄。
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-gray-600">#印度</span>
            <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-gray-600">#紀實</span>
            <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-gray-600">#航海夢</span>
            <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-gray-600">#冒險</span>
          </div>
        </div>
      </div>
    </div>
  );
}
