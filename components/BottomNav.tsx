
import React from 'react';
import { Home, Compass, Plus, MessageSquare, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface BottomNavProps {
  onCreateClick: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onCreateClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 px-4 py-2 flex items-center justify-between z-50 md:relative md:flex-col md:h-screen md:w-20 md:border-t-0 md:border-r md:py-8">
      <button 
        onClick={() => navigate('/')}
        className={`flex flex-col items-center space-y-1 ${isActive('/') ? 'text-white' : 'text-gray-500'}`}
      >
        <Home className="w-6 h-6" />
        <span className="text-[10px] md:hidden">Home</span>
      </button>

      <button 
        onClick={() => navigate('/trending')}
        className={`flex flex-col items-center space-y-1 ${isActive('/trending') ? 'text-white' : 'text-gray-500'}`}
      >
        <Compass className="w-6 h-6" />
        <span className="text-[10px] md:hidden">Discover</span>
      </button>

      <button 
        onClick={onCreateClick}
        className="relative group md:my-4"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white text-black rounded-lg px-3 py-1 flex items-center justify-center">
          <Plus className="w-6 h-6 stroke-[3px]" />
        </div>
      </button>

      <button 
        onClick={() => navigate('/ai')}
        className={`flex flex-col items-center space-y-1 ${isActive('/ai') ? 'text-white' : 'text-gray-500'}`}
      >
        <MessageSquare className="w-6 h-6" />
        <span className="text-[10px] md:hidden">Inbox</span>
      </button>

      <button 
        className="flex flex-col items-center space-y-1 text-gray-500"
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] md:hidden">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
