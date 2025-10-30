import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import ModeSelection from './components/ModeSelection';
import ManualMode from './components/ManualMode';
import SemiAutoMode from './components/SemiAutoMode';
import FullAutoMode from './components/FullAutoMode';
import type { Message, Sender } from './types';
import { defaultStudentImage } from './constants/default-assets';


const App: React.FC = () => {
  const [mode, setMode] = useState<'manual' | 'semi-auto' | 'full-auto' | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [studentName, setStudentName] = useState('豊見コトリ');
  const [studentImage, setStudentImage] = useState(defaultStudentImage);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const addMessage = useCallback((text: string, sender: Sender) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), text, sender }]);
  }, []);

  const handleSelectMode = (selectedMode: 'manual' | 'semi-auto' | 'full-auto') => {
    setMode(selectedMode);
    setMessages([]); // モード変更時にメッセージをリセット
  };

  const handleSaveSettings = (newName: string, newImage: string) => {
    setStudentName(newName);
    setStudentImage(newImage);
  };

  const renderContent = () => {
    if (!mode) {
      return <ModeSelection onSelectMode={handleSelectMode} />;
    }

    return (
      <>
        <Header 
          studentName={studentName} 
          studentImage={studentImage}
          onSettingsClick={() => setIsSettingsOpen(true)}
        />
        
        {mode === 'manual' && (
          <ManualMode
            messages={messages}
            studentImage={studentImage}
            studentName={studentName}
            addMessage={addMessage}
          />
        )}
        {mode === 'semi-auto' && (
          <SemiAutoMode
            messages={messages}
            studentImage={studentImage}
            addMessage={addMessage}
          />
        )}
        {mode === 'full-auto' && (
          <FullAutoMode 
            messages={messages}
            setMessages={setMessages}
            studentImage={studentImage}
            studentName={studentName}
            setStudentName={setStudentName}
          />
        )}
        
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          currentName={studentName}
          currentImage={studentImage}
          onSave={handleSaveSettings}
        />
      </>
    );
  }

  return (
    <div className="w-full max-w-sm h-screen max-h-[844px] bg-gray-50 font-sans antialiased flex flex-col shadow-2xl rounded-2xl overflow-hidden relative">
      {renderContent()}
    </div>
  );
};

export default App;
