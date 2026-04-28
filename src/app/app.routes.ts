import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page.component';
import { DragonballSuperPageComponent } from './pages/dragonball-super/dragonball-super-page.component';
import { ProjectDetailComponent } from './components/project-detail/project-detail';
import { ProjectListComponent } from './components/project-list/project-list';
import { ProjectFormComponent } from './components/project-form-component/project-form-component';
import { TasksListComponent } from './components/tasks-list-component/tasks-list-component';
import { TasksFormComponent } from './components/tasks-form-component/tasks-form-component';

export const routes: Routes = [
  { path: 'api/projects', component: ProjectListComponent }, 
  
  { path: 'api/tasks', component: TasksListComponent },
  { 
    path: 'api/projects/new', 
    component: ProjectFormComponent 
  },

  
  { 
    path: 'api/projects/:id', 
    component: ProjectDetailComponent 
  },

  {
    path: 'api/projects/edit/:id', 
    component: ProjectFormComponent
  },

  {
    path: 'api/tasks/edit/:id',
    component: TasksFormComponent
   
  },

  { path: '', redirectTo: '/api/projects', pathMatch: 'full' }
];