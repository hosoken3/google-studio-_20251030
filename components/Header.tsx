import React from 'react';

interface HeaderProps {
  studentName: string;
  studentImage: string;
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ studentName, studentImage, onSettingsClick }) => {
  return (
    <header className="flex-shrink-0 bg-white/80 backdrop-blur-sm shadow-md flex items-center justify-between p-3">
      <div className="flex items-center gap-3">
        <img src={studentImage} alt={studentName} className="w-12 h-12 rounded-full object-cover border-2 border-blue-200" />
        <div>
          <h1 className="text-xl font-bold text-gray-800">{studentName}</h1>
        </div>
      </div>
      <button
        onClick={onSettingsClick}
        className="text-gray-600 hover:text-blue-500 transition-colors p-2 rounded-full hover:bg-gray-100"
        aria-label="設定"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2.4l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2.4l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      </button>
    </header>
  );
};

export default Header;