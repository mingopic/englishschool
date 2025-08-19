import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Leason } from '@app/core/models/leason';
import { Unit } from '@app/core/models/unit';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-leasons-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, IconFieldModule, InputTextModule, InputIconModule],
  providers: [MessageService],
  templateUrl: './leason-list.component.html',
  styleUrls: ['./leason-list.component.scss']
})
export class LeasonListComponent {
  @Input() leasons: Leason[] = [];
  @Input() unit!: Unit | null;
  @Output() back = new EventEmitter<void>();
  @Output() editLeason = new EventEmitter<number>();
  @Output() addLeason = new EventEmitter<void>();
  @Output() viewTasks = new EventEmitter<number>();

  searchTerm: string = '';
  filteredLeasons: Leason[] = [];

  ngOnChanges() {
    this.filterLeasons();
  }

  filterLeasons() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredLeasons = [...this.leasons];
    } else {
      this.filteredLeasons = this.leasons.filter(unit =>
        unit.name.toLowerCase().includes(term) ||
        unit.description.toLowerCase().includes(term)
      );
    }
  }
}