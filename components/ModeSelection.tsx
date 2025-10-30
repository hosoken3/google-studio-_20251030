import React, { useState } from 'react';
import HowToPlayModal from './HowToPlayModal';

type Mode = 'manual' | 'semi-auto' | 'full-auto';

interface ModeSelectionProps {
  onSelectMode: (mode: Mode) => void;
}

const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelectMode }) => {
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-4">
        <div className="text-center p-8 bg-white rounded-lg shadow-xl max-w-md w-full">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">会話練習モードを選択</h1>
          <p className="text-gray-600 mb-8">練習したいモードを選んでください。</p>
          <div className="space-y-4">
            <button
              onClick={() => onSelectMode('manual')}
              className="w-full bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 transition-all duration-200 transform hover:scale-105"
            >
              マニュアルモード
            </button>
            <button
              onClick={() => onSelectMode('semi-auto')}
              className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-all duration-200 transform hover:scale-105"
            >
              セミオートモード
            </button>
            <button
              onClick={() => onSelectMode('full-auto')}
              className="w-full bg-purple-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-600 transition-all duration-200 transform hover:scale-105"
            >
              フルオートモード (AI)
            </button>
          </div>
          <div className="mt-8">
            <button
              onClick={() => setIsHowToPlayOpen(true)}
              className="text-sm text-gray-500 hover:text-blue-600 hover:underline"
            >
              遊び方はこちら
            </button>
          </div>
        </div>
      </div>
      <HowToPlayModal isOpen={isHowToPlayOpen} onClose={() => setIsHowToPlayOpen(false)} />
    </>
  );
};

export default ModeSelection;