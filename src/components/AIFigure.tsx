export default function AIFigure() {
  return (
    <div className="bg-white py-12 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-light text-gray-400 mb-12 text-center tracking-[0.2em]">AI 個人公仔</h1>
        
        <div className="bg-[#2c2c2c] p-1 shadow-2xl rounded-sm">
           <img 
            src="https://raw.githubusercontent.com/Poke-Con/Chen-Bo-Xuan-Website/main/public/ai_figure.jpg" 
            alt="AI Figure" 
            className="w-full h-auto object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop";
            }}
          />
        </div>

        <div className="mt-10 bg-gray-50 p-4 border-l-4 border-yellow-500">
          <span className="text-xl font-bold">AI 公仔</span>
        </div>
        
        <div className="mt-8 text-lg text-gray-600 leading-relaxed">
          <p>結合 3D 建模技術與 AI 視覺化，將最具個人特色的「香蕉裝」造型數位化。透過 AI 輔助，我們將真實照片轉換為極具動態感的個人公仔，象徵著在航海嚴肅紀律之外，依然保有的幽默感與冒險精神。</p>
        </div>
      </div>
    </div>
  );
}
