import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeDetail } from './components/employee-detail/employee-detail';
import { DepartmentInput } from './components/department-input/department-input';

const routes: Routes = [
  { path: '', component: DepartmentInput },
  { path: 'employee/:id', component: EmployeeDetail },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
