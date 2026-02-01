import { describe, it, expect, vi, beforeEach } from 'vitest';
import { of } from 'rxjs';

// Mock HttpClient
const mockHttpClient = {
  get: vi.fn(),
};

// Import the service class and manually instantiate with mock
import { DepartmentService } from './department';

describe('DepartmentService', () => {
  let service: DepartmentService;

  beforeEach(() => {
    vi.clearAllMocks();
    // Create service with mocked HttpClient
    service = new DepartmentService(mockHttpClient as any);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllDepartments', () => {
    it('should call GET /api/departments', () => {
      const mockDepartments = [
        { id: 1, name: 'Engineering', description: 'Software development' },
        { id: 2, name: 'HR', description: 'Human resources' },
      ];
      mockHttpClient.get.mockReturnValue(of(mockDepartments));

      service.getAllDepartments().subscribe(departments => {
        expect(departments).toEqual(mockDepartments);
      });

      expect(mockHttpClient.get).toHaveBeenCalledWith('/api/departments');
    });
  });
});
