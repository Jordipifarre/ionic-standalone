import { Injectable } from '@angular/core';
import { QuizSession } from 'src/app/shared/models/quiz-session.model';

@Injectable({ providedIn: 'root' })
export class QuizHistoryService {
  private history: QuizSession[] = [];

  saveSession(session: QuizSession): void {
    this.history.push(session);
  }

  getHistory(): QuizSession[] {
    return this.history;
  }

  clearHistory(): void {
    this.history = [];
  }
}
