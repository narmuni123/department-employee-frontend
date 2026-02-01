import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.css',
})
export class EmployeeDetail implements OnInit {
  employee: Employee | null = null;
  loading: boolean = false;
  error: string | null = null;
  isEditing: boolean = false;
  private originalEmployee: Employee | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      if (!isNaN(id)) {
        this.fetchEmployee(id);
      } else {
        this.error = 'Invalid employee ID';
      }
    } else {
      this.error = 'Employee ID not provided';
    }
  }

  private fetchEmployee(id: number): void {
    this.loading = true;
    this.error = null;
    this.employeeService.getEmployeeById(id).subscribe({
      next: (employee) => {
        this.employee = employee;
        this.originalEmployee = { ...employee };
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message === 'Resource not found' ? 'Employee not found' : err.message;
        this.loading = false;
      }
    });
  }

  onEdit(): void {
    if (this.employee) {
      this.originalEmployee = { ...this.employee };
    }
    this.isEditing = true;
  }

  onSave(): void {
    if (!this.employee) return;
    
    this.loading = true;
    this.error = null;
    this.employeeService.updateEmployee(this.employee.id, this.employee).subscribe({
      next: (updatedEmployee) => {
        this.employee = updatedEmployee;
        this.originalEmployee = { ...updatedEmployee };
        this.isEditing = false;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  onDelete(): void {
    if (!this.employee) return;
    
    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }
    
    this.loading = true;
    this.error = null;
    this.employeeService.deleteEmployee(this.employee.id).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  onCancel(): void {
    if (this.originalEmployee) {
      this.employee = { ...this.originalEmployee };
    }
    this.isEditing = false;
  }
}
