import { Routes } from '@angular/router';
import { DepartmentInput } from './components/department-input/department-input';
import { EmployeeDetail } from './components/employee-detail/employee-detail';

export const routes: Routes = [
  { path: '', component: DepartmentInput },
  { path: 'employee/:id', component: EmployeeDetail },
];
