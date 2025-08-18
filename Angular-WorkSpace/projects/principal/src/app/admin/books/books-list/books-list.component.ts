import { Component, EventEmitter, Output, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '@app/core/models/book';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';


@Component({
  selector: 'app-books-list',
  standalone: true,
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.scss'],
  imports: [CommonModule, FormsModule, TableModule, IconFieldModule, InputTextModule, InputIconModule],
  providers: [MessageService],
})
export class BooksListComponent {
  readonly books = input<Book[]>([]);
  @Output() goToUnits = new EventEmitter<number>();
  @Output() editBook = new EventEmitter<number>();
  @Output() addBook = new EventEmitter<Book>();

  searchTerm: string = '';
  filteredBooks: Book[] = [];
  showBooksModal = false;
  showAddBookModal = false;
  lastId: number = 4;
  newBook: Book = {
      bookId: 0,
      name: '',
      description: '',
      active: true,
      bookImage: '',
      insertedDate: new Date(),
    };

  ngOnChanges() {
    this.filterBooks();
  }

  filterBooks() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredBooks = [...this.books()];
    } else {
      this.filteredBooks = this.books().filter(book =>
        book.name.toLowerCase().includes(term) ||
        book.description.toLowerCase().includes(term)
      );
    }
  }

  openAddBookModal() {
    this.showAddBookModal = true;
  }

  closeAddBookModal() {
    this.showAddBookModal = false;
  }

  onSaveBook() {
    if (this.newBook.name.trim() === '' || this.newBook.description.trim() === '') {
      return;
    }

    this.lastId++;
    const newBook: Book = {
      ...this.newBook,
      bookId: this.lastId,
      insertedDate: new Date(),
    };

    this.filterBooks();
    this.closeAddBookModal();

    // Limpia el formulario
    this.newBook = {
      bookId: 0,
      name: '',
      description: '',
      active: true,
      bookImage: '',
      insertedDate: new Date(),
    };
  }
  
}

function getFromCache<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
}

function setToCache<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}
