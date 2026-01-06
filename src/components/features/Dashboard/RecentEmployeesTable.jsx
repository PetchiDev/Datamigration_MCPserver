import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './RecentEmployees.module.css';

const EMPLOYEES = [
  { id: 1, name: 'Alice Johnson', role: 'Frontend Developer', department: 'Engineering', status: 'Active', color: '#6366f1' },
  { id: 2, name: 'Bob Smith', role: 'UI/UX Designer', department: 'Design', status: 'On Leave', color: '#f59e0b' },
  { id: 3, name: 'Charlie Brown', role: 'Project Manager', department: 'Management', status: 'Active', color: '#10b981' },
  { id: 4, name: 'Diana Prince', role: 'Backend Engineer', department: 'Engineering', status: 'Offline', color: '#64748b' },
  { id: 5, name: 'Ethan Hunt', role: 'Security Analyst', department: 'IT', status: 'Active', color: '#ef4444' },
];

const RecentEmployeesTable = () => {
  const tableRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      tableRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power2.out' }
    );

    gsap.fromTo(
      rowsRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, delay: 0.6, ease: 'power2.out' }
    );
  }, []);

  return (
    <div className={styles.tableSection} ref={tableRef}>
      <div className={styles.tableHeader}>
        <h2 className={styles.tableTitle}>Recent Employees</h2>
        <button className={styles.viewAllBtn}>View All</button>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {EMPLOYEES.map((employee, index) => (
              <tr key={employee.id} ref={el => rowsRef.current[index] = el}>
                <td>
                  <div className={styles.employeeInfo}>
                    <div className={styles.avatar} style={{ backgroundColor: employee.color }}>
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span>{employee.name}</span>
                  </div>
                </td>
                <td>{employee.role}</td>
                <td>{employee.department}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[employee.status.toLowerCase().replace(' ', '')]}`}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <button className={styles.editBtn}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentEmployeesTable;
