
import React from 'react';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  studentImage: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, studentImage }) => {
  const isStudent = message.sender === 'student';

  return (
    <div className={`flex items-end gap-2 ${isStudent ? 'justify-start' : 'justify-end'}`}>
      {isStudent && (
        <img src={studentImage} alt="Student" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
      )}
      <div
        className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl text-white shadow-md`}
        style={{
          backgroundColor: isStudent ? '#3E4A56' : '#4A90E2',
          borderBottomLeftRadius: isStudent ? '4px' : '16px',
          borderBottomRightRadius: isStudent ? '16px' : '4px',
        }}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default MessageBubble;