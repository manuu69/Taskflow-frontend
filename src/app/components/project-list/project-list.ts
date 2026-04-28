import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project';
import { Observable } from 'rxjs';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css'
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];

  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit(): void {
   this.getProjects();
  }

  getProjects(): void {
      this.projectService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        console.log(this.projects)
      },
      error: (err) => console.error('Error al cargar proyectos', err)
    });
  }

  deleteProject(id: number | undefined): void {

    if (id === undefined) return;
    if (confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
      this.projectService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(project => project.id !== id);
          console.log(`Proyecto con ID ${id} eliminado`);
        },
        error: (err) => console.error('Error al eliminar proyecto', err)
      });
    }
  }

  createProject(): void {
    this.router.navigate(['/api/projects/new']);
  }

  viewDetails(id: number | undefined): void {
  if (id !== undefined) {
    this.router.navigate([`/api/projects/${id}`]);
  }
}


}
