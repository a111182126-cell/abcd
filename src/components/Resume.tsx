import { Linkedin, Instagram, Youtube, Facebook, Twitter, Mail } from 'lucide-react';

export default function Resume() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-[#2c2c2c] text-white py-12 px-6 md:px-0">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image Wrap */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 shrink-0">
            <img 
              src="https://raw.githubusercontent.com/Poke-Con/Chen-Bo-Xuan-Website/main/public/profile.jpg" 
              alt="陳柏亘"
              className="w-full h-full object-cover border-4 border-white shadow-xl"
              onError={(e) => {
                // If external raw link fails, try internal path or placeholder
                e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop";
              }}
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl font-bold mb-4 tracking-wider">陳柏亘</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 text-gray-300 text-lg mb-4">
              <span>巨蟹座</span>
              <span className="text-gray-500">|</span>
              <span>B型</span>
              <span className="text-gray-500">|</span>
              <span>2007-07-03</span>
            </div>
            
            <a 
              href="mailto:a111182126@nkust.edu.tw" 
              className="flex items-center justify-center md:justify-start gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-8"
            >
              <Mail size={18} />
              a111182126@nkust.edu.tw
            </a>

            <div className="flex justify-center md:justify-start gap-4">
              <SocialIcon icon={<Linkedin size={20} />} href="#" />
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Youtube size={20} />} href="#" />
              <SocialIcon icon={<Facebook size={20} />} href="#" />
              <SocialIcon icon={<Twitter size={20} />} href="#" />
            </div>
          </div>
        </div>
      </div>

      {/* Intro Text */}
      <div className="bg-[#f0c84b] py-8 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl font-medium leading-relaxed">
            我叫陳柏亘，目前就讀高雄科技大學 航海科五專四年級。在學期間培養了良好的紀律觀念與責任感。航海專業的訓練讓我習慣按部就班完成任務，也學會在壓力下保持冷靜與專注，遇到突發狀況能先思考再行動。
          </p>
          <p className="text-xl md:text-2xl font-medium leading-relaxed mt-4">
            我個性踏實、做事細心，對於交辦事項都會確實完成，不會推卸責任。對於不熟悉的內容也願意主動學習與請教，希望透過這份工作累積實務經驗，提升溝通與應對能力，同時為團隊盡一份心力。
          </p>
        </div>
      </div>

      {/* Education & Info */}
      <div className="max-w-4xl mx-auto py-12 px-6">
        <Section title="學歷">
          <div className="mt-4">
            <div className="text-gray-500 mb-1">2022-09 ~</div>
            <div className="text-xl font-medium">高雄科技大學 航海科四年級</div>
          </div>
        </Section>

        <Section title="語言能力">
          <div className="flex gap-4 mt-4">
            <Tag label="英文" value="略懂" />
            <Tag label="台語" value="精通" />
          </div>
        </Section>

        <Section title="專業證照">
          <ul className="mt-4 space-y-2 text-lg text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
              基本安全訓練
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
              保全職責
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
              保全意識
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
              救生艇
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
              進階滅火
            </li>
          </ul>
        </Section>

        <div className="mt-16 text-center">
          <button className="bg-[#f0c84b] hover:bg-[#e0b83b] text-white px-10 py-3 rounded-md text-xl font-bold shadow-lg transition-all transform hover:scale-105">
            與我聯絡
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <div className="inline-block bg-[#a0bfc3] px-3 py-1 text-white text-lg font-medium mb-4">
        {title}
      </div>
      <div className="border-b border-gray-200 pb-2">
        {children}
      </div>
    </div>
  );
}

function Tag({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex border border-gray-200 rounded-sm overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 text-gray-600 font-medium">{label}</div>
      <div className="bg-white px-4 py-2 font-semibold">{value}</div>
    </div>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 text-gray-400 hover:text-white hover:border-white transition-all"
    >
      {icon}
    </a>
  );
}
