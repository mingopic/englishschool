import { Routes } from '@angular/router';
import { UseradminComponent } from './useradmin/useradmin.component';
import { StudentsComponent } from './students/students.component';
import { BooksComponent } from './books/books.component';

export const ADMIN_ROUTES: Routes = [
  { path: 'users', component: UseradminComponent},
  { path: 'students', component: StudentsComponent},
  { path: 'books', component: BooksComponent }
];
