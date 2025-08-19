import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { Observable } from "rxjs";
import { Book } from "../models/book";

@Injectable({
  providedIn: 'root'
})
export class bookService {
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  GetGetAll(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.baseUrl}/api/book/GetAll`);
  }

  SaveBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${this.baseUrl}/api/book`, book);
  }

  UpdateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.baseUrl}/api/book/${book.bookId}`, book);
  }

  DeleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/book/${id}`);
  }
}