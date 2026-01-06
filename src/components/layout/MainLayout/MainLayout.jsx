import React from 'react';
import { Outlet } from '@tanstack/react-router';
import Sidebar from '../Sidebar';
import Navbar from '../Navbar';
import styles from './MainLayout.module.css';

const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.mainContent}>
        <Navbar />
        <main className={styles.outlet}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
