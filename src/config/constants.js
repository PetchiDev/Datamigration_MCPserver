export const API = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  ENDPOINTS: {
    EMPLOYEES: '/employees',
  },
};

export const ROUTES = {
  DASHBOARD: '/',
  EMPLOYEES: '/employees',
  DATA_MIGRATION: '/data-migration',
};

export const UI = {
  SIDEBAR_WIDTH: '260px',
  ANIMATION_DURATION: {
    FAST: 0.3,
    MEDIUM: 0.5,
    SLOW: 0.8,
  },
};

export const MESSAGES = {
  ERROR: {
    GENERIC: 'Something went wrong!',
    FETCH_EMPLOYEES: 'Failed to fetch employees.',
  },
  SUCCESS: {
    ADD_EMPLOYEE: 'Employee added successfully!',
    EDIT_EMPLOYEE: 'Employee updated successfully!',
    DELETE_EMPLOYEE: 'Employee deleted successfully!',
  },
};
