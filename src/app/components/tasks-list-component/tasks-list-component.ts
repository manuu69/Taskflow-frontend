import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks-list-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks-list-component.html',
  styleUrl: './tasks-list-component.css'
})
export class TasksListComponent implements OnInit {

  allTasks: Task[] = [];
  searchTerm: string = '';

  constructor(private taskService: TaskService, private router: Router) { }

  ngOnInit(): void {
    this.taskService.getAllTasks().subscribe({
      next: (tasks) => {
          this.allTasks = tasks;
          console.log('Tareas cargadas:', this.allTasks);
      },        
      error: (err) => console.error('Error al cargar todas las tareas', err)
    });
  }

  get filteredTasks(): Task[] {
    return this.allTasks.filter(task => 
      task.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  deleteTask(taskId: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.allTasks = this.allTasks.filter(task => task.id !== taskId);
          console.log(`Tarea con ID ${taskId} eliminada`);
        },
        error: (err) => console.error(`Error al eliminar la tarea con ID ${taskId}`, err)
      });
    }
  }

  editTask(taskId: number): void {
    this.router.navigate([`/api/tasks/edit/${taskId}`]);
    console.log(`Redirigir a editar tarea con ID ${taskId}`);
  }
}
