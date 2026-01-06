import React from 'react';
import { render, screen } from '@testing-library/react';
import StatCard from '../StatCard';

const mockIcon = () => <div data-testid="mock-icon" />;

describe('StatCard Component', () => {
  const defaultProps = {
    title: 'Total Revenue',
    value: '$45,231',
    icon: mockIcon,
    trend: 'up',
    trendValue: 12,
    color: '#6366f1',
  };

  it('renders the title and value correctly', () => {
    render(<StatCard {...defaultProps} />);
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('$45,231')).toBeInTheDocument();
  });

  it('renders the correct trend indicator for "up"', () => {
    render(<StatCard {...defaultProps} />);
    expect(screen.getByTestId('trending-up')).toBeInTheDocument();
    expect(screen.getByText('12%')).toBeInTheDocument();
  });

  it('renders the correct trend indicator for "down"', () => {
    render(<StatCard {...defaultProps} trend="down" trendValue={5} />);
    expect(screen.getByTestId('trending-down')).toBeInTheDocument();
    expect(screen.getByText('5%')).toBeInTheDocument();
  });

  it('renders the icon', () => {
    render(<StatCard {...defaultProps} />);
    expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
  });
});
