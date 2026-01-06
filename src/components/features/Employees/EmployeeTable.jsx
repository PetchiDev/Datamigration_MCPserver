import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import gsap from 'gsap';
import { Edit2, Trash2, UserPlus } from 'lucide-react';
import styles from './Employees.module.css';

const EmployeeTable = ({ employees, onEdit, onDelete, onAdd }) => {
  const tableRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      tableRef.current,
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }
    );

    gsap.fromTo(
      rowsRef.current,
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', delay: 0.2 }
    );
  }, [employees]);

  return (
    <div className={styles.tableSection} ref={tableRef}>
      <div className={styles.tableHeader}>
        <div>
          <h2 className={styles.tableTitle}>Employee Directory</h2>
          <p className={styles.tableSubtitle}>Manage your team members and their roles</p>
        </div>
        <button className={styles.addBtn} onClick={onAdd}>
          <UserPlus size={18} />
          <span>Add Employee</span>
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th className={styles.actionsHeader}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr key={employee.id} ref={el => rowsRef.current[index] = el}>
                <td>
                  <div className={styles.employeeInfo}>
                    <div className={styles.avatar} style={{ backgroundColor: employee.color || '#6366f1' }}>
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className={styles.name}>{employee.name}</span>
                  </div>
                </td>
                <td>{employee.email}</td>
                <td>{employee.role}</td>
                <td>{employee.department}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[employee.status.toLowerCase().replace(' ', '')]}`}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.editBtn} onClick={() => onEdit(employee)}>
                      <Edit2 size={16} />
                    </button>
                    <button className={styles.deleteBtn} onClick={() => onDelete(employee.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

EmployeeTable.propTypes = {
  employees: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
};

export default EmployeeTable;
