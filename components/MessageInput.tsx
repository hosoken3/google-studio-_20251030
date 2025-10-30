import React, { useState, useEffect } from 'react';
import type { Sender } from '../types';

interface MessageInputProps {
  onSendMessage: (text: string, sender: Sender) => void;
  studentName: string;
  fixedSender?: Sender;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, studentName, fixedSender }) => {
  const [text, setText] = useState('');
  const [sender, setSender] = useState<Sender>(fixedSender || 'teacher');

  useEffect(() => {
    if (fixedSender) {
      setSender(fixedSender);
    }
  }, [fixedSender]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text, sender);
      setText('');
    }
  };

  const toggleSender = () => {
    if (!fixedSender) {
      setSender(current => (current === 'teacher' ? 'student' : 'teacher'));
    }
  };
  
  const senderIsTeacher = sender === 'teacher';
  const senderName = senderIsTeacher ? '先生' : studentName;

  return (
    <form onSubmit={handleSend} className="flex-shrink-0 bg-white/80 backdrop-blur-sm border-t border-gray-200 p-3 shadow-inner flex items-center gap-2">
      <button
        type="button"
        onClick={toggleSender}
        disabled={!!fixedSender}
        className="flex-shrink-0 px-3 py-2 rounded-full font-semibold text-sm transition-colors duration-200"
        style={{
          backgroundColor: senderIsTeacher ? '#4A90E2' : '#3E4A56',
          color: 'white',
          cursor: fixedSender ? 'default' : 'pointer',
        }}
        aria-label={`話者を切り替え、現在の話者: ${senderName}`}
      >
        {senderName}
      </button>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="メッセージを入力..."
        className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-black"
        aria-label="メッセージ入力"
      />
      <button
        type="submit"
        className="flex-shrink-0 bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 disabled:opacity-50 transition-colors"
        disabled={!text.trim()}
        aria-label="メッセージを送信"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
        </svg>
      </button>
    </form>
  );
};

export default MessageInput;
