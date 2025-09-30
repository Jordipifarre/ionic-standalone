import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
} from '@ionic/angular/standalone';
import { TaskService } from 'src/app/services/task.service';
import { Task } from '../../shared/models/task.model'
import { TaskListComponent } from './components/task-list/task-list.component';




@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TaskListComponent
  ]
})
export class TasksPage implements OnInit {

  taskService = inject(TaskService);
  fb = inject(FormBuilder);

  taskForm!: FormGroup;
  allTasks: Task[] = [];
  currentPage = 0;
  pageSize = 20;

  constructor() { }

  ngOnInit() {

    this.taskForm = this.fb.group({
      tasks: this.fb.array([])
    });
    this.loadTasks();
    
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: tasks => {
        this.allTasks = tasks;
        this.currentPage = 0;
        this.tasks.clear();
        this.loadMoreTasks();
      },
      error: err => console.error(err)
    });
  }

  get tasks(): FormArray {
    return this.taskForm.get('tasks') as FormArray;
  }

  loadMoreTasks(event?: any): void {
    const start = this.currentPage * this.pageSize;
    const end = start + this.pageSize;
    const nextTasks = this.allTasks.slice(start, end);

    const taskFGs = nextTasks.map(task =>
      this.fb.group({
        id: task.id,
        title: task.title,
        completed: task.completed,
        userId: task.userId
      })
    );

    taskFGs.forEach(fg => (this.tasks as FormArray).push(fg));
    this.currentPage++;

    if (event) {
      event.target.complete();
    }

    if (this.tasks.length >= this.allTasks.length && event) {
      event.target.disabled = true;
    }
  }

  onToggleTask(index: number): void {

    const taskGroup = this.tasks.at(index);
    const updatedTask: Task = {
      id: taskGroup.value.id,
      title: taskGroup.value.title,
      completed: !taskGroup.value.completed,
      userId: taskGroup.value.userId 
    };

    this.taskService.updateTask(updatedTask).subscribe({
      next: () => console.log('Task updated successfully'),
      error: err => console.error('Error updating task', err)
    });

  }

}
