import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { App } from './app';
import { DepartmentInput } from './components/department-input/department-input';
import { EmployeeTableComponent } from './components/employee-table/employee-table';
import { EmployeeDetail } from './components/employee-detail/employee-detail';

/**
 * AppModule configuration for Angular Employee Department Frontend.
 * 
 * This application uses Angular's standalone component architecture where:
 * - The app is bootstrapped via main.ts using bootstrapApplication() and app.config.ts
 * - All components are standalone and import their own dependencies
 * - This module provides NgModule-based configuration for compatibility
 * 
 * Requirements fulfilled:
 * - 7.1: FormsModule imported for ngModel binding support
 * - 7.2: HttpClientModule imported for HTTP communication
 * - 7.3: All components imported (DepartmentInput, EmployeeTableComponent, EmployeeDetail)
 * - 7.4: App component is the root component (bootstrapped via bootstrapApplication in main.ts)
 * - 7.5: Angular naming conventions followed for all files
 */
@NgModule({
  declarations: [],
  imports: [
    // Core Angular modules
    BrowserModule,
    AppRoutingModule,
    // Required modules per Requirements 7.1 and 7.2
    FormsModule,
    HttpClientModule,
    // Standalone components per Requirement 7.3
    // Note: Standalone components are imported, not declared
    App,
    DepartmentInput,
    EmployeeTableComponent,
    EmployeeDetail
  ],
  providers: []
})
export class AppModule { }
