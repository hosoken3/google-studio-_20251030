import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';
import AISetup from './AISetup';
import type { Message, Sender } from '../types';
import { defaultAIPrompt } from '../constants/default-assets';

// Per Gemini API guidelines, initialize with API key from environment variables.
let ai: GoogleGenAI;
// This check ensures the app doesn't crash if the API key is missing.
if (process.env.API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} else {
  // Log a warning for developers if the API key is not set.
  console.warn("API_KEY environment variable not set. Full-auto mode will not work.");
}

interface FullAutoModeProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  studentImage: string;
  studentName: string;
  setStudentName: (name: string) => void;
}

const FullAutoMode: React.FC<FullAutoModeProps> = ({ messages, setMessages, studentImage, studentName, setStudentName }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [isAiSetupComplete, setIsAiSetupComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = useCallback((text: string, sender: Sender) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), text, sender }]);
  }, [setMessages]);

  const handleStartAIChat = async (name: string, prompt: string) => {
    if (!ai) {
        alert("APIキーが設定されていません。フルオートモードは利用できません。");
        return;
    }
    setStudentName(name);
    setIsLoading(true);

    const systemInstruction = prompt;
    
    // Per Gemini API guidelines, create a new chat session.
    const newChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
    });
    setChat(newChat);
    setIsAiSetupComplete(true);

    try {
      // Per Gemini API guidelines, use sendMessage to interact with the chat.
      const response = await newChat.sendMessage({ message: "こんにちは、先生！" });
      // Per Gemini API guidelines, extract text from the response.text property.
      addMessage(response.text, 'student');
    } catch (error) {
      console.error("AI chat initialization failed:", error);
      addMessage("エラーが発生しました。もう一度お試しください。", 'student');
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    if (!chat || messages.length === 0) return;

    const lastMessage = messages[messages.length - 1];
    if (lastMessage.sender === 'teacher' && !isLoading) {
      setIsLoading(true);
      const getAIResponse = async () => {
        try {
          const response = await chat.sendMessage({ message: lastMessage.text });
          addMessage(response.text, 'student');
        } catch (error) {
          console.error("Error getting AI response:", error);
          addMessage("すみません、エラーが起きました。もう一度話しかけてください。", 'student');
        } finally {
          setIsLoading(false);
        }
      };
      getAIResponse();
    }
  }, [messages, chat, isLoading, addMessage]);
  
  const handleMessageFromTeacher = (text: string, sender: Sender) => {
    addMessage(text, sender);
  };

  const renderInputComponent = () => {
    if (isLoading) {
      return (
        <div className="flex-shrink-0 p-4 text-center text-gray-500 bg-white/80 border-t border-gray-200">
          <p>AIが返信を考えています...</p>
        </div>
      );
    }
    return (
      <MessageInput 
        onSendMessage={handleMessageFromTeacher}
        studentName={studentName}
        fixedSender="teacher" 
      />
    );
  };

  if (!isAiSetupComplete) {
    return <AISetup onStart={handleStartAIChat} studentName={studentName} onStudentNameChange={setStudentName} defaultPrompt={defaultAIPrompt} />;
  }

  return (
    <>
      <ChatWindow messages={messages} studentImage={studentImage} />
      {renderInputComponent()}
    </>
  );
};

export default FullAutoMode;
