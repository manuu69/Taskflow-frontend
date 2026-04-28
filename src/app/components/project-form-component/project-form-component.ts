import { Component, OnInit } from '@angular/core';
import {  FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project';

@Component({
  selector: 'app-project-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './project-form-component.html',
  styleUrl: './project-form-component.css'
})
export class ProjectFormComponent implements OnInit {

  projectForm: FormGroup;
  isEditMode: boolean = false;
  projectId?: number;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private route: ActivatedRoute,
    public router: Router,) 
    {
      this.projectForm = this.fb.group({
        name: ['', [Validators.required, Validators.minLength(10)]],
        code: ['', [Validators.required]],
        description: ['', [Validators.required, Validators.minLength(10)]],
      });
    }

  ngOnInit(): void {

    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.projectId) {
      this.isEditMode = true;
      this.loadProjectData(this.projectId);
    }
  }

  loadProjectData(Id: number): void {
    this.projectService.getProjectById(Id).subscribe({
      next: (project) => {
        this.projectForm.patchValue({
          name: project.name,
          code: project.code,
          description: project.description
        });
      },
      error: (err) => console.error('Error al cargar proyecto', err)
    });
  }

  onSubmit(): void {

    if (this.projectForm.invalid) {
      return;
    }

    const projectData = this.projectForm.value;

    if (this.isEditMode && this.projectId) {
      this.projectService.updateProject(this.projectId, projectData).subscribe({
        next: () => {
          console.log('Proyecto actualizado con éxito');
          this.router.navigate(['/api/projects']);
        },
        error: (err) => console.error('Error al actualizar proyecto', err)
      });
    } else {
      this.projectService.createProject(projectData).subscribe({
        next: () => {
          console.log('Proyecto creado con éxito');
          this.router.navigate(['/api/projects']);
        },
        error: (err) => console.error('Error al crear proyecto', err)
      });
    }
  }

  goBack(): void {
    if (this.isEditMode) {
      this.router.navigate([`/api/projects/${this.projectId}`]);
    } else {
      this.router.navigate(['/api/projects']);
    }
  }
}
