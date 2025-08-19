import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar'; // Si usas Angular Material
import { Book } from '@app/core/models/book';
import { Task } from '@app/core/models/task';
import { Unit } from '@app/core/models/unit';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { BooksListComponent } from "./books-list/books-list.component";
import { UnitsListComponent } from "./units-list/units-list.component";
import { TasksListComponent } from "./tasks-list/tasks-list.component";
import { FormsModule } from '@angular/forms';
import { Leason } from '@app/core/models/leason';
import { LeasonListComponent } from "./leason-list/leason-list.component";

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, IconFieldModule, InputTextModule, InputIconModule, BooksListComponent, UnitsListComponent, TasksListComponent, LeasonListComponent],
  providers: [MessageService],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.scss']
})
export class BooksComponent implements OnInit {
  tabs = [
    { label: 'Libros' },
    { label: 'Unidades' },
    { label: 'Lecciones' },
    { label: 'Tareas/Quiz' }
  ];

  books: Book[] = [
    {
      bookId: 1,
      name: 'Inglés Básico',
      description: 'Libro para principiantes',
      active: true,
      bookImage: 'basic.jpg',
      insertedDate: new Date('2024-01-01')
    },
    {
      bookId: 2,
      name: 'Inglés Intermedio',
      description: 'Libro nivel intermedio',
      active: true,
      bookImage: 'intermediate.jpg',
      insertedDate: new Date('2024-02-01')
    }
  ];

  units: Unit[] = [
    {
      unitId: 1,
      bookId: 1,
      name: 'Saludos',
      description: 'Aprende a saludar',
      insertedDate: new Date('2024-01-05'),
      active: false
    },
    {
      unitId: 2,
      bookId: 1,
      name: 'Colores',
      description: 'Aprende los colores',
      insertedDate: new Date('2024-01-10'),
      active: false
    },
    {
      unitId: 3,
      bookId: 2,
      name: 'Pasado Simple',
      description: 'Uso del pasado simple',
      insertedDate: new Date('2024-02-10'),
      active: false
    }
  ];

  leasons: Leason[] = [
    {
      leasonId: 1,
      unitId: 1,
      name: 'Saludos formales',
      description: 'Saludos en situaciones formales',
      insertedDate: new Date('2024-01-06'),
      active: false
    },
    {
      leasonId: 2,
      unitId: 1,
      name: 'Saludos informales',
      description: 'Saludos entre amigos',
      insertedDate: new Date('2024-01-07'),
      active: false
    },
    {
      leasonId: 3,
      unitId: 2,
      name: 'Colores primarios',
      description: 'Rojo, azul, amarillo',
      insertedDate: new Date('2024-01-11'),
      active: false
    },
    {
      leasonId: 4,
      unitId: 3,
      name: 'Pasado de verbos regulares',
      description: 'Reglas y ejemplos',
      insertedDate: new Date('2024-02-11'),
      active: false
    }
  ];

  tasks: Task[] = [
    {
      taskId: 1,
      leasonId: 1,
      name: 'Quiz de saludos',
      description: 'Responde el quiz de saludos',
      insertedDate: new Date('2024-01-08'),
      isQuiz: false,
      active: false
    },
    {
      taskId: 2,
      leasonId: 2,
      name: 'Ejercicio de conversación',
      description: 'Simula una conversación informal',
      insertedDate: new Date('2024-01-09'),
      isQuiz: false,
      active: false
    },
    {
      taskId: 3,
      leasonId: 3,
      name: 'Colores en inglés',
      description: 'Escribe los colores en inglés',
      insertedDate: new Date('2024-01-12'),
      isQuiz: false,
      active: false
    },
    {
      taskId: 4,
      leasonId: 4,
      name: 'Pasado simple',
      description: 'Completa las frases en pasado',
      insertedDate: new Date('2024-02-12'),
      isQuiz: false,
      active: false
    }
  ];

  selectedBook: Book | null = null;
  selectedUnit: Unit | null = null;
  selectedUnitId: number | null = null;
  selectedLeason: Leason | null = null;
  selectedLeasonId: number | null = null;
  selectedTabIndex = 0;
  isTransitioning = false;

  // Nueva propiedad para el término de búsqueda
  filteredBooks: Book[] = []; // Libros filtrados
  filteredUnits: Unit[] = []; // Unidades filtradas
  filteredLeasons: Leason[] = []; // Lecciones filtradas (usando el mismo modelo de Unit)
  filteredTasks: Task[] = []; // Tareas filtradas
  searchTerm = ''; // Nuevo: guarda el filtro de libros
  unitSearchTerm = ''; // Nuevo: guarda el filtro de unidades
  leasonSearchTerm = ''; // Nuevo: guarda el filtro de lecciones
  taskSearchTerm = ''; // Nuevo: guarda el filtro de tareas
  isVerticalTabs = false; // Nuevo: controla la orientación de las tabs
  isSwitcherTabs = false; // Nuevo: controla si se muestra el switcher de tabs

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.selectTab(0); // Iniciar en la pestaña de Libros
    
  }


  selectTab(index: number) {
    if (this.selectedTabIndex !== index) {
      this.isTransitioning = true;
      setTimeout(() => {
        this.selectedTabIndex = index;
        this.isTransitioning = false;
      }, 400); // Duración de la transición en ms
    }
  }

  // Cuando seleccionas un libro
  onGoToUnits(bookId: number) {
    this.selectedBook = this.books.find(b => b.bookId === bookId) || null;
    this.selectedUnit = null;
    this.selectedUnitId = null;
    this.selectTab(1);
  }

  onGoToLeasons(unitId: number) {
    this.selectedUnit = this.units.find(u => u.unitId === unitId) || null;
    this.selectedLeason = null;
    this.selectedLeasonId = null;
    this.selectTab(2);
  }

  // Cuando seleccionas una lección
  onViewLeasons(unitId: number) {
    this.selectedUnit = this.units.find(u => u.unitId === unitId) || null;
    this.selectedUnitId = unitId;
    this.pageFlipToTab(3);
  }
  
  // Cuando seleccionas una unidad
  onViewTasks(leasonId: number) {
    this.selectedLeason = this.leasons.find(u => u.leasonId === leasonId) || null;
    this.selectedLeasonId = leasonId;
    this.pageFlipToTab(4);
  }

  pageFlipToTab(tabIndex: number) {
    this.isTransitioning = true;
    // Aquí puedes agregar una clase CSS para el efecto de "dar vuelta a la página"
    setTimeout(() => {
      this.selectedTabIndex = tabIndex;
      this.isTransitioning = false;
    }, 600); // Un poco más largo para el efecto
  }

  // Volver a libros
  onBackToBooks() {
    this.selectedBook = null;
    this.selectedUnit = null;
    this.selectedUnitId = null;
    this.selectedLeason = null;
    this.selectedLeasonId = null;
    this.pageFlipToTab(0);
  }

  // Volver a unidades
  onBackToUnits() {
    // No limpies selectedBook ni unitSearchTerm
    this.selectedUnit = null;
    this.selectedUnitId = null;
    this.pageFlipToTab(1);
  }

  onBackToLeasons() {
    // No limpies selectedUnit ni leasonSearchTerm
    this.selectedLeason = null;
    this.selectedLeasonId = null;
    this.pageFlipToTab(2);
  }

  get unitsOfSelectedBook(): Unit[] {
    return this.selectedBook
      ? this.units.filter(u => u.bookId === this.selectedBook?.bookId)
      : [];
  }

  get leasonsOfSelectedUnit(): Leason[] {
    return this.selectedUnit
      ? this.leasons.filter(u => u.unitId === this.selectedUnit?.unitId)
      : [];
  }

  get tasksOfSelectedLeason(): Task[] {
    return this.selectedLeasonId
      ? this.tasks.filter(t => t.leasonId === this.selectedLeasonId)
      : [];
  }

  isTabDisabled(index: number): boolean {
    if (index === 1) {
      // Unidades solo si hay libro seleccionado
      return !this.selectedBook;
    }
    if (index === 2) {
      // Lecciones solo si hay unidad seleccionada
      return !this.selectedUnit;
    }
    if (index === 3) {
      // Tareas solo si hay una leccion seleccionada
      return !this.selectedLeason;
    }
    return false;
  }

  onTabClick(index: number) {
    if (this.isTabDisabled(index)) {
      if (index === 1) {
        this.showMessage('Selecciona un libro desde la tabla para ver sus unidades.');
      }
      if (index === 2) {
        this.showMessage('Selecciona una unidad desde la tabla para ver sus lecciones.');
      }
      if (index === 3) {
        this.showMessage('Selecciona una leccion desde la tabla para ver sus tareas.');
      }
      return;
    }
    this.selectTab(index);
  }

  showMessage(msg: string) {
    this.snackBar.open(msg, 'Cerrar', { duration: 3000 });
  }

  filterBooks() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredBooks = this.books.filter(book =>
      book.name.toLowerCase().includes(term) ||
      book.description.toLowerCase().includes(term)
    );
  }

  filterUnits() {
    const term = this.unitSearchTerm.trim().toLowerCase();
    this.filteredUnits = this.units.filter(unit =>
      unit.bookId === this.selectedBook?.bookId && (
        unit.name.toLowerCase().includes(term) ||
        unit.description.toLowerCase().includes(term)
      )
    );
  }

  filterLeasons() {
    const term = this.leasonSearchTerm.trim().toLowerCase();
    this.filteredLeasons = this.leasons.filter(leason =>
      leason.unitId === this.selectedUnit?.unitId && (
        leason.name.toLowerCase().includes(term) ||
        leason.description.toLowerCase().includes(term)
      )
    );
  }

  filterTasks() {
    const term = this.taskSearchTerm?.trim().toLowerCase() || '';
    this.filteredTasks = this.tasks.filter(task =>
      task.leasonId === this.selectedLeason?.leasonId && (
        task.name.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term)
      )
    );
  }
}
