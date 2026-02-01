# Implementation Plan: Angular Employee Department Frontend

## Overview

This implementation plan breaks down the Angular Employee Department Frontend into discrete coding tasks. The application connects to a Spring Boot backend for Employee and Department management, featuring services for API communication, components for user interaction, and routing for navigation.

## Tasks

- [x] 1. Set up data models and interfaces
  - [x] 1.1 Create Employee and Department interfaces in `src/app/models/`
    - Define Employee interface with id, firstName, lastName, email, departmentId, position, salary
    - Define Department interface with id, name, description
    - _Requirements: 1.1, 2.1_

- [x] 2. Implement services
  - [x] 2.1 Implement EmployeeService in `src/app/services/employee.service.ts`
    - Implement getAllEmployees() method
    - Implement getEmployeeById(id) method
    - Implement getEmployeesByDepartment(departmentId) method
    - Implement addEmployee(employee) method
    - Implement updateEmployee(id, employee) method
    - Implement deleteEmployee(id) method
    - Add error handling with catchError operator
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7_
  
  - [ ]* 2.2 Write property test for EmployeeService URL construction
    - **Property 1: Service URL Construction**
    - **Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5**
  
  - [x] 2.3 Implement DepartmentService in `src/app/services/department.service.ts`
    - Implement getAllDepartments() method
    - Add error handling
    - _Requirements: 2.1, 2.2, 2.3_
  
  - [ ]* 2.4 Write unit tests for services
    - Test each service method with mocked HttpClient
    - Test error handling scenarios
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1_

- [x] 3. Checkpoint - Ensure services compile and tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Implement DepartmentInputComponent
  - [x] 4.1 Create DepartmentInputComponent template and logic
    - Create text input field with ngModel binding for department ID
    - Create fetch button to trigger employee fetch
    - Implement onFetchEmployees() method to pass department ID to child component
    - Add Bootstrap 5 styling for responsive layout
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  
  - [ ]* 4.2 Write unit tests for DepartmentInputComponent
    - Test input field renders
    - Test button click triggers fetch
    - _Requirements: 3.1, 3.2, 3.3_

- [x] 5. Implement EmployeeTableComponent
  - [x] 5.1 Create EmployeeTableComponent template and logic
    - Add @Input() departmentId property
    - Implement ngOnChanges to fetch employees when departmentId changes
    - Create HTML table with employee columns (id, firstName, lastName, email, position)
    - Implement onRowClick() to navigate to employee detail
    - Add loading indicator and error message display
    - Add "No employees found" message for empty results
    - Add Bootstrap 5 styling for responsive table
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 8.3, 8.4_
  
  - [ ]* 5.2 Write property test for input change triggers fetch
    - **Property 2: Input Change Triggers Fetch**
    - **Validates: Requirements 4.2**
  
  - [ ]* 5.3 Write property test for row click navigation
    - **Property 3: Row Click Navigation**
    - **Validates: Requirements 4.4**
  
  - [ ]* 5.4 Write unit tests for EmployeeTableComponent
    - Test @Input property binding
    - Test empty state message
    - Test loading state
    - _Requirements: 4.1, 4.3, 4.6_

- [x] 6. Checkpoint - Ensure department input and table components work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Implement EmployeeDetailComponent
  - [x] 7.1 Create EmployeeDetailComponent template and logic
    - Extract employee ID from route parameters using ActivatedRoute
    - Fetch employee details on init using EmployeeService
    - Display employee details in a form layout
    - Implement edit mode toggle with isEditing flag
    - Implement onEdit() to enable editing
    - Implement onSave() to call updateEmployee service method
    - Implement onDelete() to call deleteEmployee and navigate home
    - Implement onCancel() to exit edit mode
    - Add loading indicator and error message display
    - Add "Employee not found" error handling
    - Add Bootstrap 5 styling for responsive form
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 8.3, 8.4_
  
  - [ ]* 7.2 Write property test for route parameter extraction
    - **Property 4: Route Parameter Extraction and Fetch**
    - **Validates: Requirements 5.1, 5.2**
  
  - [ ]* 7.3 Write property test for form submission
    - **Property 5: Form Submission Updates Employee**
    - **Validates: Requirements 5.5**
  
  - [ ]* 7.4 Write property test for delete operation
    - **Property 6: Delete Triggers Service and Navigation**
    - **Validates: Requirements 5.6**
  
  - [ ]* 7.5 Write unit tests for EmployeeDetailComponent
    - Test route parameter extraction
    - Test edit/delete button rendering
    - Test error state for not found
    - _Requirements: 5.1, 5.3, 5.4, 5.8_

- [ ] 8. Configure routing and module
  - [x] 8.1 Update AppRoutingModule with routes
    - Configure root path `/` to DepartmentInputComponent
    - Configure `/employee/:id` to EmployeeDetailComponent
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [x] 8.2 Update AppModule configuration
    - Import FormsModule
    - Import HttpClientModule
    - Declare all components
    - Verify AppComponent bootstrap
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 9. Implement AppComponent shell
  - [x] 9.1 Create AppComponent with router-outlet
    - Add navigation header with app title
    - Add router-outlet for component rendering
    - Add Bootstrap 5 container styling
    - _Requirements: 7.4, 8.1, 8.2_

- [ ] 10. Checkpoint - Ensure application compiles and runs
  - Ensure all tests pass, ask the user if questions arise.

- [ ]* 11. Write async state management property test
  - **Property 7: Async State Management**
  - Test loading state transitions during API calls
  - Test error state display on failures
  - **Validates: Requirements 8.3, 8.4**

- [ ] 12. Final integration and verification
  - [x] 12.1 Verify all components wire together correctly
    - Test navigation flow from department input to employee table to employee detail
    - Verify @Input binding between DepartmentInputComponent and EmployeeTableComponent
    - Verify routing works for all paths
    - _Requirements: 3.3, 4.4, 5.6, 6.1, 6.2_
  
  - [ ]* 12.2 Write integration tests
    - Test full user flow from department selection to employee detail
    - Test navigation between views
    - _Requirements: 3.3, 4.4, 5.6, 6.1, 6.2_

- [ ] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties using fast-check
- Unit tests validate specific examples and edge cases using Vitest
- The project already has Angular 21, Bootstrap 5, and Vitest configured
