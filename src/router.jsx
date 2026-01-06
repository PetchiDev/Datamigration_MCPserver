import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import DataMigration from './pages/DataMigration';

const rootRoute = createRootRoute({
  component: MainLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
});

const employeesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employees',
  component: Employees,
});

const dataMigrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/data-migration',
  component: DataMigration,
});

const routeTree = rootRoute.addChildren([indexRoute, employeesRoute, dataMigrationRoute]);

export const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent',
});
