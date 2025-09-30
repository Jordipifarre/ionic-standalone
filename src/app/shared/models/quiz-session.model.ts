import { AnswerHistory } from "./answer-history.model";

export interface QuizSession {
  date: Date;
  answers: AnswerHistory[];
}
