import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeTableComponent } from '../employee-table/employee-table';

@Component({
  selector: 'app-department-input',
  standalone: true,
  imports: [FormsModule, CommonModule, EmployeeTableComponent],
  templateUrl: './department-input.html',
  styleUrl: './department-input.css',
})
export class DepartmentInput {
  departmentId: string = '';
  selectedDepartmentId: number | null = null;

  onFetchEmployees(): void {
    const trimmedId = this.departmentId.trim();
    const parsedId = parseInt(trimmedId, 10);
    if (trimmedId && !isNaN(parsedId)) {
      this.selectedDepartmentId = parsedId;
    } else {
      this.selectedDepartmentId = null;
    }
  }
}
