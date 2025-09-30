import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-quiz-menu',
  templateUrl: './quiz-menu.page.html',
  styleUrls: ['./quiz-menu.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, RouterLink, CommonModule],
})
export class QuizMenuPage {
  goToHistory() {
    console.log('Anar a historial (no implementat)');
  }
}
