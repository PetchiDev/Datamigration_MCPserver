import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Employees from '../Employees';
import { employeeService } from '../../services/employee.service';

// Mock the employee service
jest.mock('../../services/employee.service', () => ({
  employeeService: {
    getEmployees: jest.fn(),
  },
}));

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

describe('Employees Page', () => {
  it('shows loading state initially', async () => {
    employeeService.getEmployees.mockResolvedValue([]);
    const queryClient = createTestQueryClient();
    
    render(
      <QueryClientProvider client={queryClient}>
        <Employees />
      </QueryClientProvider>
    );
    
    expect(screen.getByText(/Loading employees.../i)).toBeInTheDocument();
  });

  it('renders employee list after loading', async () => {
    const mockEmployees = [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Dev', department: 'Eng', status: 'Active' },
    ];
    employeeService.getEmployees.mockResolvedValue(mockEmployees);
    const queryClient = createTestQueryClient();
    
    render(
      <QueryClientProvider client={queryClient}>
        <Employees />
      </QueryClientProvider>
    );
    
    await waitFor(() => {
      expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    });
    expect(screen.getByText('alice@example.com')).toBeInTheDocument();
  });
});
