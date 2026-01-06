import React, { useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { LayoutDashboard, Users, LogOut, ChevronRight, Database } from 'lucide-react';
import gsap from 'gsap';
import { ROUTES } from '../../../config/constants';
import styles from './Sidebar.module.css';

const MENU_ITEMS = [
  { name: 'Dashboard', route: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { name: 'Employees', route: ROUTES.EMPLOYEES, icon: Users },
  { name: 'Data Migration', route: ROUTES.DATA_MIGRATION, icon: Database },
];

const Sidebar = () => {
  const sidebarRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    // Sidebar slide-in animation
    gsap.fromTo(
      sidebarRef.current,
      { x: -300, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    // Links staggered fade-in
    gsap.fromTo(
      linksRef.current,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.4 }
    );
  }, []);

  return (
    <aside className={styles.sidebar} ref={sidebarRef}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>A</div>
        <h2 className={styles.logoText}>Admin<span>Dash</span></h2>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.menuList}>
          {MENU_ITEMS.map((item, index) => (
            <li 
              key={item.name} 
              ref={el => linksRef.current[index] = el}
              className={styles.menuItem}
            >
              <Link 
                to={item.route} 
                activeProps={{ className: styles.activeLink }}
                className={styles.link}
              >
                <item.icon size={20} className={styles.icon} />
                <span className={styles.linkText}>{item.name}</span>
                <ChevronRight size={16} className={styles.chevron} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <button className={styles.logoutButton}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
