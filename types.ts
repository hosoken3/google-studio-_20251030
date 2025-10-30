export type Sender = 'student' | 'teacher';

export interface Message {
  id: number;
  text: string;
  sender: Sender;
}

export interface ResponseOption {
  text: string;
  nextStage: number | null; // null indicates end of conversation branch
}

export interface ConversationNode {
  studentMessage: string | null;
  responses: ResponseOption[];
}

export type ConversationTree = Record<number, ConversationNode>;

// New type for AI response
export interface ConversationStage {
  stage: number;
  studentMessage: string | null;
  responses: ResponseOption[];
}
