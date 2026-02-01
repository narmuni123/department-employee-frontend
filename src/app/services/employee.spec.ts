import { describe, it, expect, vi, beforeEach } from 'vitest';
import { of } from 'rxjs';

// Mock HttpClient
const mockHttpClient = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
};

// Import the service class and manually instantiate with mock
import { EmployeeService } from './employee';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    vi.clearAllMocks();
    // Create service with mocked HttpClient
    service = new EmployeeService(mockHttpClient as any);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllEmployees', () => {
    it('should call GET /api/employees', () => {
      const mockEmployees = [{ id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', departmentId: 1 }];
      mockHttpClient.get.mockReturnValue(of(mockEmployees));

      service.getAllEmployees().subscribe(employees => {
        expect(employees).toEqual(mockEmployees);
      });

      expect(mockHttpClient.get).toHaveBeenCalledWith('/api/employees');
    });
  });

  describe('getEmployeeById', () => {
    it('should call GET /api/employees/:id', () => {
      const mockEmployee = { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', departmentId: 1 };
      mockHttpClient.get.mockReturnValue(of(mockEmployee));

      service.getEmployeeById(1).subscribe(employee => {
        expect(employee).toEqual(mockEmployee);
      });

      expect(mockHttpClient.get).toHaveBeenCalledWith('/api/employees/1');
    });
  });

  describe('getEmployeesByDepartment', () => {
    it('should call GET /api/employees?departmentId=:id', () => {
      const mockEmployees = [{ id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', departmentId: 5 }];
      mockHttpClient.get.mockReturnValue(of(mockEmployees));

      service.getEmployeesByDepartment(5).subscribe(employees => {
        expect(employees).toEqual(mockEmployees);
      });

      expect(mockHttpClient.get).toHaveBeenCalledWith('/api/employees?departmentId=5');
    });
  });

  describe('addEmployee', () => {
    it('should call POST /api/employees', () => {
      const newEmployee = { id: 0, firstName: 'Jane', lastName: 'Doe', email: 'jane@test.com', departmentId: 1 };
      mockHttpClient.post.mockReturnValue(of({ ...newEmployee, id: 2 }));

      service.addEmployee(newEmployee).subscribe(employee => {
        expect(employee.id).toBe(2);
      });

      expect(mockHttpClient.post).toHaveBeenCalledWith('/api/employees', newEmployee);
    });
  });

  describe('updateEmployee', () => {
    it('should call PUT /api/employees/:id', () => {
      const updatedEmployee = { id: 1, firstName: 'John', lastName: 'Smith', email: 'john@test.com', departmentId: 1 };
      mockHttpClient.put.mockReturnValue(of(updatedEmployee));

      service.updateEmployee(1, updatedEmployee).subscribe(employee => {
        expect(employee.lastName).toBe('Smith');
      });

      expect(mockHttpClient.put).toHaveBeenCalledWith('/api/employees/1', updatedEmployee);
    });
  });

  describe('deleteEmployee', () => {
    it('should call DELETE /api/employees/:id', () => {
      mockHttpClient.delete.mockReturnValue(of(undefined));

      service.deleteEmployee(1).subscribe();

      expect(mockHttpClient.delete).toHaveBeenCalledWith('/api/employees/1');
    });
  });
});
