import React from 'react';
import { render, screen } from '@testing-library/react';
import Sidebar from '../Sidebar.jsx';

// Mock TanStack Router's Link
jest.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, activeProps }) => <a href={to}>{children}</a>,
}));

describe('Sidebar Component', () => {
  it('renders the logo text', () => {
    render(<Sidebar />);
    expect(screen.getByText('Admin')).toBeInTheDocument();
    expect(screen.getByText('Dash')).toBeInTheDocument();
  });

  it('renders the navigation links', () => {
    render(<Sidebar />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Employees')).toBeInTheDocument();
  });

  it('renders the logout button', () => {
    render(<Sidebar />);
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });
});
