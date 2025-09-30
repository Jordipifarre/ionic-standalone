import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonCheckbox,
  IonInfiniteScroll,
  IonInfiniteScrollContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonList,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonInfiniteScroll,
    IonInfiniteScrollContent
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  @Input() tasks!: FormArray;
  @Output() toggle = new EventEmitter<number>();
  @Output() loadMore = new EventEmitter<any>();

  get taskGroups(): FormGroup[] {
    return this.tasks.controls as FormGroup[];
  }
}
