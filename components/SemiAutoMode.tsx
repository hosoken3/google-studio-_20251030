import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import ResponseOptions from './ResponseOptions';
import type { Message, Sender, ConversationTree, ResponseOption } from '../types';

const initialConversationTree: ConversationTree = {
    0: {
      studentMessage: null,
      responses: [{ text: "こんにちは！元気ですか？", nextStage: 1 }],
    },
    1: {
      studentMessage: "はい、元気です。先生は？",
      responses: [
        { text: "私も元気ですよ。ありがとう。今日は何をしましたか？", nextStage: 2 },
        { text: "それは良かった。週末はどうでしたか？", nextStage: 3 },
      ],
    },
    2: {
      studentMessage: "今日は学校で勉強しました。",
      responses: [
        { text: "偉いですね。何の教科が一番好きですか？", nextStage: 4 },
        { text: "そうですか。宿題は終わりましたか？", nextStage: 5 },
      ],
    },
    3: {
        studentMessage: "週末は公園に行きました。",
        responses: [
            { text: "楽しそうですね！誰と行きましたか？", nextStage: 6 },
        ]
    },
    4: { studentMessage: "数学が好きです。", responses: [{ text: "素晴らしい！また明日。", nextStage: null }] },
    5: { studentMessage: "はい、終わりました。", responses: [{ text: "よくできました！また明日。", nextStage: null }] },
    6: { studentMessage: "家族と行きました。", responses: [{ text: "いいですね！また明日。", nextStage: null }] },
};

interface SemiAutoModeProps {
  messages: Message[];
  studentImage: string;
  addMessage: (text: string, sender: Sender) => void;
}

const SemiAutoMode: React.FC<SemiAutoModeProps> = ({ messages, studentImage, addMessage }) => {
  const [currentStage, setCurrentStage] = useState<number | null>(0);

  const handleSelectResponse = (option: ResponseOption) => {
    addMessage(option.text, 'teacher');
    
    if (option.nextStage !== null) {
      const nextNode = initialConversationTree[option.nextStage];
      if (nextNode && nextNode.studentMessage) {
        setTimeout(() => {
          addMessage(nextNode.studentMessage!, 'student');
        }, 800);
      }
    }
    setCurrentStage(option.nextStage);
  };

  const options = currentStage !== null ? initialConversationTree[currentStage]?.responses || [] : [];

  return (
    <>
      <ChatWindow messages={messages} studentImage={studentImage} />
      <ResponseOptions options={options} onSelect={handleSelectResponse} disabled={options.length === 0} />
    </>
  );
};

export default SemiAutoMode;
