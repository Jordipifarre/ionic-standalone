import { Injectable } from '@angular/core';
import { Question } from 'src/app/shared/models/question.model';
import { QUIZ_QUESTIONS } from '../data/questions';


@Injectable({ providedIn: 'root' })
export class QuizService {
  
  private questions: Question[] = QUIZ_QUESTIONS;   
    

  private currentIndex = 0;

  getCurrentQuestion(): Question {
    return this.questions[this.currentIndex];
  }

  nextQuestion(): Question | null {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      return this.questions[this.currentIndex];
    }
    return null;
  }

  hasMoreQuestions(): boolean {
    return this.currentIndex < this.questions.length - 1;
  }

  
}
