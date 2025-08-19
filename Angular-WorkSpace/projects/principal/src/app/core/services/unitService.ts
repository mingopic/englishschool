import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { Observable } from "rxjs";
import { Unit } from "../models/unit";

@Injectable({
  providedIn: 'root'
})
export class unitService {
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  GetGetAll(): Observable<Unit[]> {
    return this.http.get<Unit[]>(`${this.baseUrl}/api/unit/GetAll`);
  }

  GetByBookId(bookId: number): Observable<Unit[]> {
    return this.http.get<Unit[]>(`${this.baseUrl}/api/unit/GetByBookId/${bookId}`);
  }

  Update(unit: Unit): Observable<Unit> {
    return this.http.put<Unit>(`${this.baseUrl}/api/unit/Update`, unit);
  }

  Delete(unitId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/unit/Delete/${unitId}`);
  }

  Edit(unit: Unit): Observable<Unit> {
    return this.http.post<Unit>(`${this.baseUrl}/api/unit/Edit`, unit);
  }
}