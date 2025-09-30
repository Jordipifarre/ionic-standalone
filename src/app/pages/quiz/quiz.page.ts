import { Component, inject, OnInit } from '@angular/core';
import { QuizService } from 'src/app/services/quiz.service';
import { QuizHistoryService } from 'src/app/services/quiz-history.service';
import { Question } from 'src/app/shared/models/question.model';
import { AnswerHistory} from 'src/app/shared/models/answer-history.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuizSession } from 'src/app/shared/models/quiz-session.model';
import { IonHeader, IonButton, IonToolbar, IonCardContent, IonTitle, IonContent, IonItem, IonCard, IonCardTitle, IonCardHeader, IonList, IonRadio, IonLabel, IonModal, IonRadioGroup } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  imports: [IonRadioGroup, IonModal, IonLabel, IonRadio, IonList, IonCardHeader, IonCardTitle, IonCard, IonItem, IonContent, IonHeader, IonButton, IonToolbar, IonCardContent, IonTitle, ReactiveFormsModule, CommonModule],
  standalone: true,
})
export class QuizPage implements OnInit {
  private quizService = inject(QuizService);
  private historyService = inject(QuizHistoryService);
  private fb = inject(FormBuilder);

  currentSession: QuizSession = {
    date: new Date(),
    answers: [],
  };

  quizForm!: FormGroup;
  question: Question | null = null;
  modalOpen = false;
  modalMessage = '';
  hasAnswered = false;

  ngOnInit(): void {
    this.loadQuestion();
  }

  loadQuestion(): void {
    this.question = this.quizService.getCurrentQuestion();
    this.buildForm();
  }

  buildForm(): void {
    this.quizForm = this.fb.group({
      answer: [null, Validators.required],
    });
  }

  get correctAnswerIndex(): number | undefined {
    return this.question?.correctAnswerIndex;
  }

  submitAnswer(): void {
    const selectedAnswer = this.quizForm.value.answer;

    if (selectedAnswer == null) {
      console.log('Selecciona una resposta abans de continuar.');
      return;
    }

    const isCorrect = selectedAnswer === this.correctAnswerIndex;

    const answerHistory: AnswerHistory = {
      question: this.question!,
      selectedAnswerIndex: selectedAnswer,
      isCorrect,
    };

    this.currentSession.answers.push(answerHistory);

    if (this.quizService.hasMoreQuestions()) {
      this.modalMessage = isCorrect
        ? '✅ Resposta correcta!' 
        : `❌ Resposta incorrecta. La correcta era: ${this.question?.options[this.correctAnswerIndex!]}`;
    } else {
      // No queden més preguntes: final del quiz
      this.historyService.saveSession(this.currentSession);
      this.modalMessage = '🎉 Has completat totes les preguntes del quiz!';
    }

    this.hasAnswered = true;
    this.modalOpen = true;
  }


  nextQuestion(): void {
    const next = this.quizService.nextQuestion();
    if (next) {
      this.question = next;
      this.buildForm();
      this.hasAnswered = false;
    } else {
      this.historyService.saveSession(this.currentSession);
      this.question = null;
    }
  }

  hasMoreQuestions(): boolean {
    return this.quizService.hasMoreQuestions();
  }

  onRadioChange(event: any) {
    const value = event.detail?.value;
    this.quizForm.patchValue({ answer: value });
  }

  closeModal() {
    this.modalOpen = false;
  }

  getScore(): number {
    return this.currentSession.answers.filter(a => a.isCorrect).length;
  }


}
