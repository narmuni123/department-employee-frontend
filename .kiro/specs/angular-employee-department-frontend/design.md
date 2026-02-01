# Design Document: Angular Employee Department Frontend

## Overview

This design document describes the architecture and implementation details for an Angular frontend application that manages Employees and Departments. The application connects to a Spring Boot backend via RESTful APIs and provides a user interface for viewing, adding, editing, and deleting employee records organized by department.

The application follows Angular best practices with a modular architecture, separating concerns between services (data access), components (UI), and routing (navigation).

## Architecture

```mermaid
graph TB
    subgraph "Angular Application"
        subgraph "Components Layer"
            AC[AppComponent]
            DIC[DepartmentInputComponent]
            ETC[EmployeeTableComponent]
            EDC[EmployeeDetailComponent]
        end
        
        subgraph "Services Layer"
            ES[EmployeeService]
            DS[DepartmentService]
        end
        
        subgraph "Core Modules"
            RM[RouterModule]
            FM[FormsModule]
            HCM[HttpClientModule]
        end
    end
    
    subgraph "Backend API"
        EA[/api/employees]
        DA[/api/departments]
    end
    
    AC --> DIC
    DIC --> ETC
    ETC --> ES
    EDC --> ES
    DIC --> DS
    
    ES --> HCM
    DS --> HCM
    
    HCM --> EA
    HCM --> DA
    
    RM --> DIC
    RM --> EDC
```

### Component Hierarchy

```mermaid
graph TD
    App[AppComponent] --> Router[router-outlet]
    Router --> DIC[DepartmentInputComponent]
    Router --> EDC[EmployeeDetailComponent]
    DIC --> ETC[EmployeeTableComponent]
```

### Data Flow

```mermaid
sequenceDiagram
    participant User
    participant DIC as DepartmentInputComponent
    participant ETC as EmployeeTableComponent
    participant ES as EmployeeService
    participant API as Backend API
    
    User->>DIC: Enter Department ID
    User->>DIC: Click Fetch Button
    DIC->>ETC: Pass departmentId via @Input
    ETC->>ES: getEmployeesByDepartment(id)
    ES->>API: GET /api/employees?departmentId=id
    API-->>ES: Employee[]
    ES-->>ETC: Observable<Employee[]>
    ETC-->>User: Display Employee Table
    User->>ETC: Click Employee Row
    ETC->>Router: Navigate to /employee/:id
```

## Components and Interfaces

### Employee Interface

```typescript
interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  departmentId: number;
  position?: string;
  salary?: number;
}
```

### Department Interface

```typescript
interface Department {
  id: number;
  name: string;
  description?: string;
}
```

### EmployeeService Interface

```typescript
@Injectable({ providedIn: 'root' })
class EmployeeService {
  private apiUrl = '/api/employees';
  
  constructor(private http: HttpClient) {}
  
  getAllEmployees(): Observable<Employee[]>;
  getEmployeeById(id: number): Observable<Employee>;
  getEmployeesByDepartment(departmentId: number): Observable<Employee[]>;
  addEmployee(employee: Employee): Observable<Employee>;
  updateEmployee(id: number, employee: Employee): Observable<Employee>;
  deleteEmployee(id: number): Observable<void>;
}
```

### DepartmentService Interface

```typescript
@Injectable({ providedIn: 'root' })
class DepartmentService {
  private apiUrl = '/api/departments';
  
  constructor(private http: HttpClient) {}
  
  getAllDepartments(): Observable<Department[]>;
}
```

### DepartmentInputComponent Interface

```typescript
@Component({
  selector: 'app-department-input',
  templateUrl: './department-input.component.html',
  styleUrls: ['./department-input.component.css']
})
class DepartmentInputComponent {
  departmentId: string = '';
  selectedDepartmentId: number | null = null;
  
  onFetchEmployees(): void;
}
```

### EmployeeTableComponent Interface

```typescript
@Component({
  selector: 'app-employee-table',
  templateUrl: './employee-table.component.html',
  styleUrls: ['./employee-table.component.css']
})
class EmployeeTableComponent implements OnChanges {
  @Input() departmentId: number | null = null;
  
  employees: Employee[] = [];
  loading: boolean = false;
  error: string | null = null;
  
  ngOnChanges(changes: SimpleChanges): void;
  onRowClick(employee: Employee): void;
}
```

### EmployeeDetailComponent Interface

```typescript
@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
class EmployeeDetailComponent implements OnInit {
  employee: Employee | null = null;
  loading: boolean = false;
  error: string | null = null;
  isEditing: boolean = false;
  
  ngOnInit(): void;
  onEdit(): void;
  onSave(): void;
  onDelete(): void;
  onCancel(): void;
}
```

## Data Models

### Employee Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | number | Yes | Unique identifier |
| firstName | string | Yes | Employee's first name |
| lastName | string | Yes | Employee's last name |
| email | string | Yes | Employee's email address |
| departmentId | number | Yes | Reference to department |
| position | string | No | Job position/title |
| salary | number | No | Employee salary |

### Department Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | number | Yes | Unique identifier |
| name | string | Yes | Department name |
| description | string | No | Department description |

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Fetch all employees |
| GET | /api/employees/:id | Fetch employee by ID |
| GET | /api/employees?departmentId=:id | Fetch employees by department |
| POST | /api/employees | Create new employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |
| GET | /api/departments | Fetch all departments |

### Application Routes

| Path | Component | Description |
|------|-----------|-------------|
| / | DepartmentInputComponent | Home page with department input |
| /employee/:id | EmployeeDetailComponent | Employee detail view |



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Service URL Construction

*For any* valid employee ID, department ID, or employee data object, the EmployeeService and DepartmentService SHALL construct the correct API URL and use the appropriate HTTP method (GET, POST, PUT, DELETE) for the requested operation.

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 2.1**

### Property 2: Input Change Triggers Fetch

*For any* valid department ID passed to EmployeeTableComponent via @Input, when the input value changes, the component SHALL call the EmployeeService to fetch employees for that department.

**Validates: Requirements 4.2**

### Property 3: Row Click Navigation

*For any* employee displayed in the EmployeeTableComponent, clicking that employee's row SHALL trigger navigation to `/employee/:id` where `:id` is the clicked employee's ID.

**Validates: Requirements 4.4**

### Property 4: Route Parameter Extraction and Fetch

*For any* route `/employee/:id` where `:id` is a valid employee ID, the EmployeeDetailComponent SHALL extract the ID from route parameters and call the EmployeeService to fetch that employee's details.

**Validates: Requirements 5.1, 5.2**

### Property 5: Form Submission Updates Employee

*For any* valid employee data entered in the edit form, submitting the form SHALL call the EmployeeService update method with the employee ID and updated data.

**Validates: Requirements 5.5**

### Property 6: Delete Triggers Service and Navigation

*For any* employee displayed in EmployeeDetailComponent, clicking the delete button SHALL call the EmployeeService delete method with the employee ID and navigate to the home page upon success.

**Validates: Requirements 5.6**

### Property 7: Async State Management

*For any* async operation (API call), the component SHALL set loading state to true before the operation and set it to false after completion, and SHALL display an error message if the operation fails.

**Validates: Requirements 8.3, 8.4**

## Error Handling

### HTTP Error Handling

| Error Type | Handling Strategy |
|------------|-------------------|
| 404 Not Found | Display "Employee not found" message, offer navigation back |
| 400 Bad Request | Display validation error message from server |
| 500 Server Error | Display generic error message, suggest retry |
| Network Error | Display connection error, suggest checking network |

### Component Error States

```typescript
// Error state pattern for components
interface ComponentState {
  loading: boolean;
  error: string | null;
  data: T | null;
}
```

### Service Error Handling

Services should use RxJS `catchError` operator to handle HTTP errors:

```typescript
getEmployeeById(id: number): Observable<Employee> {
  return this.http.get<Employee>(`${this.apiUrl}/${id}`).pipe(
    catchError(this.handleError)
  );
}

private handleError(error: HttpErrorResponse): Observable<never> {
  let errorMessage = 'An error occurred';
  if (error.status === 404) {
    errorMessage = 'Resource not found';
  } else if (error.status === 0) {
    errorMessage = 'Network error. Please check your connection.';
  }
  return throwError(() => new Error(errorMessage));
}
```

### Form Validation

- Department ID input: Required, must be a valid number
- Employee edit form: Required fields validated before submission
- Display inline validation errors using Bootstrap form validation classes

## Testing Strategy

### Dual Testing Approach

This application uses both unit tests and property-based tests for comprehensive coverage:

- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property tests**: Verify universal properties across all valid inputs

### Unit Testing

**Framework**: Vitest (already configured in the project)

**Service Tests**:
- Test each service method with mocked HttpClient
- Verify correct URL construction
- Verify correct HTTP method usage
- Test error handling scenarios

**Component Tests**:
- Test component initialization
- Test @Input property binding
- Test user interactions (clicks, form submissions)
- Test navigation calls
- Test loading and error states

**Example Unit Test Structure**:
```typescript
describe('EmployeeService', () => {
  it('should fetch all employees', () => {
    // Specific example test
  });
  
  it('should handle 404 error', () => {
    // Edge case test
  });
});
```

### Property-Based Testing

**Framework**: fast-check (recommended for TypeScript/JavaScript)

**Configuration**: Minimum 100 iterations per property test

**Property Test Tagging Format**: 
```typescript
// Feature: angular-employee-department-frontend, Property N: [property description]
```

**Property Tests to Implement**:

1. **Property 1 Test**: Generate random employee/department IDs and data, verify URL construction
2. **Property 2 Test**: Generate random department IDs, verify fetch is triggered on input change
3. **Property 3 Test**: Generate random employees, verify navigation URL construction
4. **Property 4 Test**: Generate random route parameters, verify extraction and service call
5. **Property 5 Test**: Generate random employee data, verify update service call
6. **Property 6 Test**: Generate random employee IDs, verify delete and navigation
7. **Property 7 Test**: Generate random async scenarios, verify loading/error state management

### Test File Organization

```
src/app/
├── services/
│   ├── employee.service.ts
│   ├── employee.service.spec.ts      # Unit tests
│   ├── employee.service.property.spec.ts  # Property tests
│   ├── department.service.ts
│   └── department.service.spec.ts
├── components/
│   ├── department-input/
│   │   ├── department-input.component.ts
│   │   └── department-input.component.spec.ts
│   ├── employee-table/
│   │   ├── employee-table.component.ts
│   │   └── employee-table.component.spec.ts
│   └── employee-detail/
│       ├── employee-detail.component.ts
│       └── employee-detail.component.spec.ts
```

### Test Coverage Goals

- Services: 100% method coverage
- Components: All user interactions and state changes
- Error scenarios: All HTTP error codes handled
- Edge cases: Empty data, invalid inputs, network failures
