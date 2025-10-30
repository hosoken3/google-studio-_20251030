import React from 'react';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';
import type { Message, Sender } from '../types';

interface ManualModeProps {
  messages: Message[];
  studentImage: string;
  studentName: string;
  addMessage: (text: string, sender: Sender) => void;
}

const ManualMode: React.FC<ManualModeProps> = ({ messages, studentImage, studentName, addMessage }) => {
  return (
    <>
      <ChatWindow messages={messages} studentImage={studentImage} />
      <MessageInput onSendMessage={addMessage} studentName={studentName} />
    </>
  );
};

export default ManualMode;
