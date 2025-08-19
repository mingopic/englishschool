import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { Observable } from "rxjs";
import { Task } from "../models/task";

@Injectable({
  providedIn: 'root'
})
export class taskService {
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  GetGetAll(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/api/task/GetAll`);
  }

  GetByLessonId(lessonId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/api/task/GetByLessonId/${lessonId}`);
  }

  AddTask(task: Task): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/api/task/Add`, task);
  }

  UpdateTask(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/api/task/Update/${task.leasonId}`, task);
  }

  DeleteTask(taskId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/task/Delete/${taskId}`);
  }
}