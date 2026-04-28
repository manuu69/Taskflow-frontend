import { Task } from './../models/task';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly API_URL = `${environment.apiUrl}/tasks`

  constructor(private http: HttpClient){}

  getAllTasks(): Observable<Task[]>{
    return this.http.get<Task[]>(this.API_URL)
  }

  getTaskById(id: number): Observable<Task>{
    return this.http.get<Task>(`${this.API_URL}/${id}`) 
  }

  getTasksByProjectId(projectId: number): Observable<Task[]>{
    return this.http.get<Task[]>(`${this.API_URL}/projects/${projectId}`);
  }
  
  createTask(task: Task): Observable<Task>{
    return this.http.post<Task>(this.API_URL, task);
  }

  deleteTask(id: number): Observable<void>{
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  updateTask(id: number, task: Task): Observable<Task>{
    return this.http.put<Task>(`${this.API_URL}/${id}`, task);
  }
}
