import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { Observable } from "rxjs";
import { Leason } from "../models/leason";

@Injectable({
    providedIn: 'root'
  })

  export class leasonService {
    baseUrl = environment.baseUrl;

    constructor(private http: HttpClient) { }

    GetGetAll(): Observable<Leason[]> {
      return this.http.get<Leason[]>(`${this.baseUrl}/api/book/GetAll`);
    }

    getByUnitId(unitId: number): Observable<Leason[]> {
      return this.http.get<Leason[]>(`${this.baseUrl}/api/leason/byUnit/${unitId}`);
    }

    save(leason: Leason): Observable<Leason> {
      return this.http.post<Leason>(`${this.baseUrl}/api/leason`, leason);
    }

    update(leason: Leason): Observable<Leason> {
      return this.http.put<Leason>(`${this.baseUrl}/api/leason/${leason.leasonId}`, leason);
    }

    delete(leasonId: number): Observable<void> {
      return this.http.delete<void>(`${this.baseUrl}/api/leason/${leasonId}`);
    }

    edit(leasonId: number, leason: Partial<Leason>): Observable<Leason> {
      return this.http.patch<Leason>(`${this.baseUrl}/api/leason/${leasonId}`, leason);
    }
  }