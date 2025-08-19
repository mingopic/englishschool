import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '@app/core/models/task';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { DraganddropModule } from "draganddrop";
import { Leason } from '@app/core/models/leason';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, IconFieldModule, InputTextModule, InputIconModule, DraganddropModule],
  providers: [MessageService],
  templateUrl: './tasks-list.component.html',
  styleUrls: ['./tasks-list.component.scss']
})
export class TasksListComponent implements OnChanges {
  @Input() leason!: Leason | null;
  @Input() tasks: Task[] = [];
  @Output() addTask = new EventEmitter<void>();
  @Output() editTask = new EventEmitter<number>();
  @Output() viewQuiz = new EventEmitter<Task>();
  @Output() back = new EventEmitter<void>();

  filteredTasks: Task[] = [...this.tasks];
  searchTerm = '';
  minRows = 6;
  get dummyRows() {
    return Array(this.minRows - this.filteredTasks.length > 0 ? this.minRows - this.filteredTasks.length : 0);
  }

  selectedQuizTask: Task | null = null;
  selectedLeasonTasks: Task[] = [];
  newTask: Task = {
    taskId: 0,
    leasonId: 0,
    name: '',
    description: '',
    active: true,
    insertedDate: new Date(),
    quizContentJson: '',
    isQuiz: false
  };
  showTasksModal = false;
  showAddTaskModal = false;
  isQuiz = false;
  showQuizBuilderModal = false;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['leason'] || changes['tasks']) {
      this.filterTasks();
    }
  }

  filterTasks() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredTasks = this.tasks.filter(task =>
      task.leasonId === this.leason?.leasonId &&
      (task.name.toLowerCase().includes(term) ||
      task.description.toLowerCase().includes(term))
    );
  }

  onViewQuiz(task: Task) {
    if (task.isQuiz) {
      this.selectedQuizTask = task;
    }
  }

  getQuizHtml(task: Task): string {
    try {
      const json = JSON.parse(task.quizContentJson || '{}');
      return json.html || '';
    } catch {
      return '<div class="text-danger">Error al cargar el contenido del quiz.</div>';
    }
  }

  onViewTasks(unitId: number) {
    // Filtra las tareas de la unidad seleccionada
    this.selectedLeasonTasks = this.tasks.filter(task => task.leasonId === unitId);
    this.showTasksModal = true;
  }

  closeTasksModal() {
    this.showTasksModal = false;
  }

  openAddTaskModal() {
    this.isQuiz = false;
    this.showAddTaskModal = true;
  }

  closeAddTaskModal() {
    this.showAddTaskModal = false;
  }

  closeQuizBuilderModal() {
    this.showQuizBuilderModal = false;
  }

  onSaveTask() {
    if (this.isQuiz) {
      // Abrir el modal del builder de quiz
      this.showQuizBuilderModal = true;
      // Opcional: puedes cerrar el modal de agregar tarea si lo deseas
      // this.showAddTaskModal = false;
    } else {
      // Lógica para guardar tarea normal (puedes emitir un evento o agregar a un array)
      // Ejemplo: this.tasks.push({...this.newTask, isQuiz: false, unitId: this.unit?.unitId || 0});
      this.closeAddTaskModal();
    }
  }
}
