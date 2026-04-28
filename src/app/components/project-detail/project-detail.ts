import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-detail',
  imports: [FormsModule, CommonModule],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css'
})
export class ProjectDetailComponent implements OnInit {
    project?: Project
    projectTasks?: Task[]
    mostrarTareas: boolean = false;
    closeTasks: boolean = true;
    mostrarModalTarea: boolean = false;
    newTask = { title: '', description: '', status: 'TO_DO' };

    constructor(
      private route: ActivatedRoute,
      private projectService: ProjectService,
      private taskService: TaskService,
      private router: Router
    ){}

    ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
    
      this.projectService.getProjectById(id).subscribe({
        next: (data) => this.project = data,
        error: (err) => console.error('No se encontró', err)
      });
    }

    goBack(){
      this.router.navigate(['api/projects']);
    }

    showTasks(){
      
    if(this.projectTasks && this.projectTasks.length > 0){
      this.toggleTasks();
      return;
    }

      const id = Number(this.route.snapshot.paramMap.get('id'))

      
          this.taskService.getTasksByProjectId(id).subscribe({
          next: (tasks) => {
            this.projectTasks = tasks;
            this.toggleTasks();
        },
        error: (err) => console.error("Error al traer tareas", err) 
      });
      if (this.mostrarTareas == true) this.mostrarTareas = false;
      
    }
    editProject() {
      if (!this.project || !this.project.id) return;
      this.router.navigate([`/api/projects/edit/${this.project.id}`]);
    }
    deleteProject() {
      if (!this.project || !this.project.id) return;
      if (confirm('¿Seguro que quieres borrar este proyecto?')) {
        this.projectService.deleteProject(this.project.id).subscribe(() => {
        this.router.navigate(['/api/projects']);
        });
      }
    }

    toggleTasks(): void {
      this.mostrarTareas = !this.mostrarTareas;
    }

    openCreateTaskModal() {
      this.mostrarModalTarea = true;
    }

closeModal() {
  this.mostrarModalTarea = false;
  this.newTask = { title: '', description: '', status: 'TO_DO' }; // Limpiamos
}

saveTask() {
    if (!this.project || !this.project.id) return;

    const taskToBeSaved = {
      ...this.newTask,
      projectId: this.project.id
    };

    this.taskService.createTask(taskToBeSaved).subscribe({
      next: (task) => {

        if (!this.projectTasks) this.projectTasks = [];

        console.log('Tarea creada con éxito:', task);
        this.projectTasks?.push(task);
      },
      error: (err) => {
        console.error('Error al crear tarea:', err);
      }
    });

    console.log('Guardando tarea:', this.newTask, 'en el proyecto:', this.project.id);
    this.closeModal();
  }

  }

