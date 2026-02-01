import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-table',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css',
})
export class EmployeeTableComponent implements OnChanges {
  @Input() departmentId: number | null = null;
  employees: Employee[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['departmentId'] && this.departmentId !== null) {
      this.fetchEmployees();
    }
  }

  private fetchEmployees(): void {
    if (this.departmentId === null) {
      return;
    }
    
    this.loading = true;
    this.error = null;
    this.employeeService.getEmployeesByDepartment(this.departmentId).subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to fetch employees';
        this.loading = false;
        this.employees = [];
      }
    });
  }

  onRowClick(employee: Employee): void {
    this.router.navigate(['/employee', employee.id]);
  }

  deleteEmployee(empId: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(empId).subscribe(() => {
        this.employees = this.employees.filter(e => e.id !== empId);
      });
    }
  }
}
