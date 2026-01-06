import '@testing-library/jest-dom';

// Mock GSAP since it's hard to test animations in JSDOM
jest.mock('gsap', () => ({
    fromTo: jest.fn(),
    to: jest.fn(),
    timeline: jest.fn(() => ({
        fromTo: jest.fn().mockReturnThis(),
        to: jest.fn().mockReturnThis(),
    })),
}));

// Mock Lucide icons
jest.mock('lucide-react', () => ({
    TrendingUp: () => <div data-testid="trending-up" />,
    TrendingDown: () => <div data-testid="trending-down" />,
    Users: () => <div data-testid="users-icon" />,
    UserPlus: () => <div data-testid="user-plus-icon" />,
    Briefcase: () => <div data-testid="briefcase-icon" />,
    Activity: () => <div data-testid="activity-icon" />,
    LayoutDashboard: () => <div data-testid="dashboard-icon" />,
    LogOut: () => <div data-testid="logout-icon" />,
    ChevronRight: () => <div data-testid="chevron-right-icon" />,
    Bell: () => <div data-testid="bell-icon" />,
    Search: () => <div data-testid="search-icon" />,
    User: () => <div data-testid="user-icon" />,
    Edit2: () => <div data-testid="edit-icon" />,
    Trash2: () => <div data-testid="delete-icon" />,
    X: () => <div data-testid="close-icon" />,
}));
