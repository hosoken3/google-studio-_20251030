import React, { useState } from 'react';

interface AISetupProps {
  onStart: (studentName: string, prompt: string) => void;
  studentName: string;
  onStudentNameChange: (name: string) => void;
  defaultPrompt: string;
}

const AISetup: React.FC<AISetupProps> = ({ onStart, studentName, onStudentNameChange, defaultPrompt }) => {
  const [prompt, setPrompt] = useState(defaultPrompt);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim() && prompt.trim()) {
      onStart(studentName, prompt);
    }
  };

  return (
    <div className="flex items-center justify-center h-full bg-gray-50 p-4">
      <form onSubmit={handleSubmit} className="text-center p-8 bg-white rounded-lg shadow-xl max-w-lg w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">AI会話の準備</h1>
        <p className="text-gray-600 mb-8">AIとの会話を始めるために、いくつかの情報を入力してください。</p>

        <div className="space-y-6 text-left">
          <div>
            <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">
              生徒の名前
            </label>
            <input
              id="studentName"
              type="text"
              value={studentName}
              onChange={(e) => onStudentNameChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">
              プロンプト (AIへの指示)
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="AIの役割、性格、会話のルールなどを自由に入力できます。"
              className="w-full h-40 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 resize-y"
              required
            />
             <p className="mt-2 text-xs text-gray-500">
              AIの役割や性格、会話のルールなどを自由に入力できます。この内容に基づいてAIが応答します。
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="mt-8 w-full bg-purple-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!studentName.trim() || !prompt.trim()}
        >
          会話を始める
        </button>
      </form>
    </div>
  );
};

export default AISetup;
