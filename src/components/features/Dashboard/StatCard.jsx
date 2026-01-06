import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import gsap from 'gsap';
import { TrendingUp, TrendingDown } from 'lucide-react';
import styles from './Dashboard.module.css';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 30, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
    );
  }, []);

  return (
    <div className={styles.statCard} ref={cardRef} style={{ '--accent-color': color }}>
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          <Icon size={24} />
        </div>
        <div className={`${styles.trend} ${trend === 'up' ? styles.trendUp : styles.trendDown}`}>
          {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{trendValue}%</span>
        </div>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardValue}>{value}</h3>
        <p className={styles.cardTitle}>{title}</p>
      </div>
    </div>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.elementType.isRequired,
  trend: PropTypes.oneOf(['up', 'down']).isRequired,
  trendValue: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
};

export default StatCard;
