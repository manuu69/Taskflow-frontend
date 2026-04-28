import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task';
import { ActivatedRoute, Router } from '@angular/router';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project';

@Component({
  selector: 'app-tasks-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './tasks-form-component.html',
  styleUrl: './tasks-form-component.css'
})
export class TasksFormComponent implements OnInit {

  taskForm: FormGroup;
  isEditMode: boolean = false;
  taskId?: number;
  projects: Project[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private projectService: ProjectService,
    private route: ActivatedRoute,
    public router: Router,
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      status: ['PENDING', Validators.required], // Valor inicial por defecto
      description: [''],
      projectId: [null, Validators.required]
    });
   }

  ngOnInit(): void {
    this.projectService.getProjects().subscribe(data => {
      this.projects = data;
    });
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.taskId) {
      this.isEditMode = true;

      

      this.loadTaskData(this.taskId);
    }
  }

  loadTaskData(Id: number): void {
    this.taskService.getTaskById(Id).subscribe({
      next: (task) => {
        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          status: task.status
        });

        //actualizar el projecto seleccionado en el formulario
        this.taskForm.patchValue({
        title: task.title,
        status: task.status,
        description: task.description,
        projectId: task.project?.id 
      });

      },
      error: (err) => console.error('Error al cargar tarea', err)
    });
  }

  onSubmit(): void {

    if (this.taskForm.invalid) {
      return;
    }

    const taskData = this.taskForm.value;

     if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, taskData).subscribe({
        next: (updatedTask) => {
          console.log('Tarea actualizada:', updatedTask);
          this.router.navigate(['/api/tasks']);
        },
        error: (err) => console.error('Error al actualizar tarea', err)
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: (createdTask) => {
          console.log('Tarea creada:', createdTask);
          this.router.navigate(['/api/tasks']);
        },
        error: (err) => console.error('Error al crear tarea', err)
      });
    }
  }

  goBack(): void {
    // if (this.isEditMode) {
    //   this.router.navigate([`/api/tasks/${this.taskId}`]);
    // } else {
    //   this.router.navigate(['/api/tasks']);
    // }
    this.router.navigate(['/api/tasks']);
  }
}
