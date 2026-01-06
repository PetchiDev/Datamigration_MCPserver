import React from 'react';
import { Users, UserPlus, Briefcase, Activity } from 'lucide-react';
import StatCard from '../components/features/Dashboard/StatCard';
import AnalyticsChart from '../components/features/Dashboard/AnalyticsChart';
import RecentEmployeesTable from '../components/features/Dashboard/RecentEmployeesTable';
import styles from '../components/features/Dashboard/Dashboard.module.css';

const Dashboard = () => {
  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardGrid}>
        <StatCard 
          title="Total Employees" 
          value="1,284" 
          icon={Users} 
          trend="up" 
          trendValue={12} 
          color="#6366f1" 
        />
        <StatCard 
          title="New Hires" 
          value="48" 
          icon={UserPlus} 
          trend="up" 
          trendValue={8} 
          color="#10b981" 
        />
        <StatCard 
          title="Active Projects" 
          value="24" 
          icon={Briefcase} 
          trend="down" 
          trendValue={2} 
          color="#f59e0b" 
        />
        <StatCard 
          title="Avg Performance" 
          value="92%" 
          icon={Activity} 
          trend="up" 
          trendValue={5} 
          color="#8b5cf6" 
        />
      </div>

      <AnalyticsChart />
      
      <RecentEmployeesTable />
    </div>
  );
};

export default Dashboard;
