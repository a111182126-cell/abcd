export default function Presentation() {
  return (
    <div className="bg-[#f3f3f3] py-12 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-6xl font-light text-gray-400 mb-12 text-center tracking-[0.2em]">簡報</h1>
        
        <div className="bg-white shadow-2xl rounded-lg overflow-hidden aspect-video relative flex items-center justify-center border border-gray-200">
          {/* Mockup of a Google Slides Embed or Slider */}
          <div className="w-full h-full bg-[#1a1a1a] flex flex-col items-center justify-center text-white p-10 text-center">
            <h2 className="text-4xl font-bold mb-6 tracking-wider">INDIA: SOUL SHOCK EXPEDITION</h2>
            <h3 className="text-6xl font-extrabold mb-10">印度：九人「極限露宿」</h3>
            <p className="text-xl text-gray-400">不進旅館、不求舒適，只求在極限中與真實的印度對話</p>
            
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-gray-500 font-mono text-sm">
              <div className="flex gap-4">
                <button className="hover:text-white transition-colors">◀ PREV</button>
                <span>1 / 12</span>
                <button className="hover:text-white transition-colors">NEXT ▶</button>
              </div>
              <div>GOOGLE SLIDES</div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 shadow-md rounded-md">
            <h4 className="text-xl font-bold mb-4 border-b pb-2">企劃核心</h4>
            <p className="text-gray-600">這是一場對世界觀的徹徹底底「粉碎」之旅。透過極端環境的體驗，挑戰舒適圈並重新定義旅行的意義。</p>
          </div>
          <div className="bg-white p-6 shadow-md rounded-md">
            <h4 className="text-xl font-bold mb-4 border-b pb-2">關鍵挑戰</h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>露宿月台：在無人看顧的火車站地毯而睡</li>
              <li>生理極限：連續數日不洗澡、不求水洗</li>
              <li>心理調適：面對極端的髒亂與噪音</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
