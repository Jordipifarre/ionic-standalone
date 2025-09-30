import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuizMenuPage } from './quiz-menu.page';

describe('QuizMenuPage', () => {
  let component: QuizMenuPage;
  let fixture: ComponentFixture<QuizMenuPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizMenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
