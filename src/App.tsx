import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Linkedin, 
  Instagram, 
  Youtube, 
  Facebook, 
  Twitter, 
  Menu, 
  ChevronDown,
  Globe,
  FileText,
  User,
  Video
} from 'lucide-react';

// Pages
import Resume from './components/Resume';
import Travel from './components/Travel';
import Presentation from './components/Presentation';
import AIFigure from './components/AIFigure';
import VideoPage from './components/VideoPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('resume');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pages = [
    { id: 'resume', label: '線上履歷', icon: <User size={18} /> },
    { id: 'travel', label: '旅遊', icon: <Globe size={18} /> },
    { id: 'presentation', label: '簡報', icon: <FileText size={18} /> },
    { id: 'aifigure', label: 'AI個人公仔', icon: <User size={18} /> },
    { id: 'video', label: '影片', icon: <Video size={18} /> },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'resume': return <Resume />;
      case 'travel': return <Travel />;
      case 'presentation': return <Presentation />;
      case 'aifigure': return <AIFigure />;
      case 'video': return <VideoPage />;
      default: return <Resume />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f3f3] text-gray-800 font-sans">
      {/* Navigation */}
      <nav className="bg-[#333] text-white py-3 px-4 md:px-10 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <div 
          className="text-xl font-medium cursor-pointer hover:text-gray-300 transition-colors"
          onClick={() => setCurrentPage('resume')}
        >
          線上履歷
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-1 text-sm font-medium hover:text-gray-300 transition-colors"
          >
            首頁 <ChevronDown size={16} />
          </button>
          
          <AnimatePresence>
            {isMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsMenuOpen(false)}
                />
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-3 w-48 bg-white text-gray-800 shadow-xl rounded-md overflow-hidden z-20 border border-gray-100"
                >
                  {pages.map((page) => (
                    <button
                      key={page.id}
                      onClick={() => {
                        setCurrentPage(page.id);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 hover:bg-gray-100 transition-colors ${
                        currentPage === page.id ? 'bg-gray-50 text-blue-600 font-semibold' : ''
                      }`}
                    >
                      {page.icon}
                      {page.label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white py-10 border-t border-gray-200 text-center text-gray-500 text-sm mt-10">
        <p>© 2026 陳柏亘. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
