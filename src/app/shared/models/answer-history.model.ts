import { Question } from "./question.model";

export interface AnswerHistory {
  question: Question;
  selectedAnswerIndex: number;
  isCorrect: boolean;
}
