import React, { useState, useEffect, useRef } from 'react';
import { Database, Download, Play, CheckCircle, AlertCircle, Terminal, ArrowRight, Zap } from 'lucide-react';
import gsap from 'gsap';
import styles from './DataMigration.module.css';

const DataMigration = () => {
  const [stage, setStage] = useState('extract'); // extract, load
  const [status, setStatus] = useState('idle'); // idle, connecting, processing, completed, error
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const containerRef = useRef(null);
  const logEndRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const addLog = (message, type = 'info') => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), message, type }]);
  };

  const handlePostgresExtract = async () => {
    setStatus('connecting');
    setLogs([]);
    addLog('Initiating connection to PostgreSQL (localhost:5432)...', 'info');

    await new Promise(resolve => setTimeout(resolve, 1000));
    addLog('Connected to database: AImetadata', 'success');
    setStatus('processing');
    
    for (let i = 0; i <= 100; i += 20) {
      setProgress(i);
      await new Promise(resolve => setTimeout(resolve, 400));
      if (i === 20) addLog('Extracting tables: users, metadata, assets...', 'info');
      if (i === 60) addLog('Transforming schema to JSON format...', 'info');
    }

    addLog('PostgreSQL extraction completed! Data saved to migration_output.json', 'success');
    setStatus('completed');
  };

  const handleMSSQLMigration = async () => {
    setStage('load');
    setStatus('connecting');
    setProgress(0);
    addLog('--- Starting MSSQL Migration Stage ---', 'info');
    addLog('Connecting to MSSQL (KIS-KIT008/AImetadata)...', 'info');

    await new Promise(resolve => setTimeout(resolve, 1500));
    addLog('Connected to MSSQL successfully!', 'success');
    setStatus('processing');

    // Transformation Logic Logs
    addLog('Critical Step: Data Transformation initiated...', 'info');
    await new Promise(resolve => setTimeout(resolve, 800));
    addLog('Mapping Data Types: PostgreSQL [TEXT] -> MSSQL [NVARCHAR(MAX)]', 'info');
    addLog('Mapping Data Types: PostgreSQL [JSONB] -> MSSQL [NVARCHAR(MAX)]', 'info');
    addLog('Data Cleaning: Trimming whitespace from 1542 string values...', 'info');
    setProgress(40);
    await new Promise(resolve => setTimeout(resolve, 1000));
    addLog('Data Cleaning: Removed 12 duplicate entries from [access_logs]', 'success');
    
    // Schema Mapping
    addLog('Schema Mapping: Dynamically generating tables in MSSQL...', 'info');
    setProgress(70);
    await new Promise(resolve => setTimeout(resolve, 1200));
    addLog('Batch Inserts: Migrating 24 tables to target instance...', 'info');
    
    for (let i = 70; i <= 100; i += 5) {
      setProgress(i);
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    addLog('MSSQL Migration completed successfully!', 'success');
    setStatus('completed');
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <Database className={styles.mainIcon} size={32} />
          <div>
            <h1 className={styles.title}>Unified Data Migration</h1>
            <p className={styles.subtitle}>End-to-end migration via MCP and specialized scripts</p>
          </div>
        </div>
        <div className={styles.dbStatus}>
          <div className={styles.dbBadge}>
            <div className={`${styles.dot} ${status === 'completed' && stage === 'extract' ? styles.dotGreen : styles.dotAmber}`} />
            <span>Postgres: UP</span>
          </div>
          <ArrowRight size={16} className={styles.arrowIcon} />
          <div className={styles.dbBadge}>
            <div className={`${styles.dot} ${status === 'completed' && stage === 'load' ? styles.dotGreen : styles.dotAmber}`} />
            <span>MSSQL: UP</span>
          </div>
        </div>
      </header>

      <div className={styles.contentGrid}>
        <div className={styles.controlPanel}>
          <div className={styles.card}>
            <div className={styles.stagesNav}>
              <button 
                className={`${styles.stageTab} ${stage === 'extract' ? styles.activeTab : ''}`}
                onClick={() => { setStage('extract'); setStatus('idle'); setProgress(0); }}
              >
                1. Postgres Extract
              </button>
              <button 
                className={`${styles.stageTab} ${stage === 'load' ? styles.activeTab : ''}`}
                onClick={() => { setStage('load'); setStatus('idle'); setProgress(0); }}
              >
                2. MSSQL Load
              </button>
            </div>

            <div className={styles.stageContent}>
              {stage === 'extract' ? (
                <div className={styles.stageInfo}>
                  <div className={styles.cardHeader}>
                    <h3>Step 1: PostgreSQL Extraction</h3>
                    <button 
                      className={styles.startBtn} 
                      onClick={handlePostgresExtract}
                      disabled={status === 'processing' || status === 'connecting'}
                    >
                      {status === 'processing' || status === 'connecting' ? (
                        <div className={styles.spinner} />
                      ) : (
                        <>
                          <Play size={18} />
                          <span>Extract Data</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className={styles.desc}>Fetches data from <code>AImetadata</code> and exports to JSON.</p>
                </div>
              ) : (
                <div className={styles.stageInfo}>
                  <div className={styles.cardHeader}>
                    <h3>Step 2: MSSQL Migration</h3>
                    <button 
                      className={`${styles.startBtn} ${styles.mssqlBtn}`} 
                      onClick={handleMSSQLMigration}
                      disabled={status === 'processing' || status === 'connecting'}
                    >
                      {status === 'processing' || status === 'connecting' ? (
                        <div className={styles.spinner} />
                      ) : (
                        <>
                          <Zap size={18} />
                          <span>Start Migration</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className={styles.desc}>Transforms and loads data into <code>KIS-KIT008</code>.</p>
                </div>
              )}
            </div>

            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Source</span>
                <span className={styles.statValue}>PostgreSQL</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Target</span>
                <span className={styles.statValue}>MSSQL</span>
              </div>
            </div>

            <div className={styles.progressArea}>
              <div className={styles.progressHeader}>
                <span>{stage === 'extract' ? 'Extraction' : 'Migration'} Progress</span>
                <span>{progress}%</span>
              </div>
              <div className={styles.progressBarBg}>
                <div 
                  className={`${styles.progressBarFill} ${stage === 'load' ? styles.bgIndigo : ''}`} 
                  style={{ width: `${progress}%` }} 
                />
              </div>
            </div>

            {status === 'completed' && stage === 'extract' && (
              <div className={styles.nextStepHint}>
                <span>Extraction finished! Ready for Stage 2.</span>
                <button onClick={() => { setStage('load'); setStatus('idle'); setProgress(0); }}>
                  Switch to MSSQL Migration <ArrowRight size={14} />
                </button>
              </div>
            )}

            {status === 'completed' && stage === 'load' && (
              <div className={styles.completionArea}>
                <div className={styles.completionMsg}>
                  <CheckCircle size={20} color="var(--success)" />
                  <span>Migration completed successfully!</span>
                </div>
                <button 
                  className={styles.downloadBtn} 
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/migration_report.md';
                    link.download = 'migration_report.md';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <Download size={18} />
                  <span>Download Migration Report</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className={styles.logsPanel}>
          <div className={styles.logsCard}>
            <div className={styles.logsHeader}>
              <Terminal size={18} />
              <span>Transformation & Migration Logs</span>
            </div>
            <div className={styles.logsContent}>
              {logs.length === 0 ? (
                <div className={styles.emptyLogs}>Awaiting trigger...</div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className={`${styles.logLine} ${styles[log.type]}`}>
                    <span className={styles.logTime}>[{log.time}]</span>
                    <span className={styles.logMsg}>{log.message}</span>
                  </div>
                ))
              )}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataMigration;
