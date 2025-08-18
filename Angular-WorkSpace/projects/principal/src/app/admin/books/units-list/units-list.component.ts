import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '@app/core/models/book';
import { Unit } from '@app/core/models/unit';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-units-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, IconFieldModule, InputTextModule, InputIconModule],
  providers: [MessageService],
  templateUrl: './units-list.component.html',
  styleUrls: ['./units-list.component.scss']
})
export class UnitsListComponent {
  @Input() units: Unit[] = [];
  @Input() book!: Book | null;
  @Output() back = new EventEmitter<void>();
  @Output() editUnit = new EventEmitter<number>();
  @Output() addUnit = new EventEmitter<void>();
  @Output() viewTasks = new EventEmitter<number>();

  searchTerm: string = '';
  filteredUnits: Unit[] = [];

  ngOnChanges() {
    this.filterUnits();
  }

  filterUnits() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredUnits = [...this.units];
    } else {
      this.filteredUnits = this.units.filter(unit =>
        unit.name.toLowerCase().includes(term) ||
        unit.description.toLowerCase().includes(term)
      );
    }
  }
}

function getFromCache<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
}

function setToCache<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}
