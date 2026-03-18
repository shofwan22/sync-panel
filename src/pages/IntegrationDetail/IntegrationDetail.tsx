import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './IntegrationDetail.module.css';
import { Button } from '../../components/ui/Button/Button';
import { Badge } from '../../components/ui/Badge/Badge';
import { fetchSyncData } from '../../services/api';
import toast from 'react-hot-toast';
import { SyncHistoryTable } from '../../components/SyncHistoryTable/SyncHistoryTable';
import { ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';

export const IntegrationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isSyncing, setIsSyncing] = useState(false);

  // Derive title from ID for mock purposes
  const title = id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Integration';

  const handleSyncNow = async () => {
    if (!id) return;
    setIsSyncing(true);
    try {
      const response = await fetchSyncData(id);
      // Pass the fully loaded valid data to the next page!
      navigate(`/integrations/${id}/sync`, { state: { syncData: response } });
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('An unexpected error occurred.');
      }
      setIsSyncing(false); // Stop loading ONLY if it errors
    }
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate('/')}>
        <ArrowLeft size={16} /> Back to Integrations
      </button>

      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <div className={styles.logoPlaceholder}>{title.charAt(0)}</div>
          <div>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>{title} Integration</h1>
              <Badge variant="success">Active</Badge>
            </div>
            <p className={styles.subtitle}>Manage mapping, sync rules, and history.</p>
          </div>
        </div>

        <div className={styles.actions}>
          <Button 
            onClick={handleSyncNow} 
            isLoading={isSyncing}
          >
            <RefreshCw size={16} className={styles.icon} />
            Sync Now
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total Records Synced</div>
          <div className={styles.statValue}>1,245,600</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Last Successful Sync</div>
          <div className={styles.statValue}>1 hour ago</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Current Version</div>
          <div className={styles.statValue}>v128</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Health Status</div>
          <div className={styles.statValueSuccess}>
            <CheckCircle2 size={18} /> Healthy
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Sync History</h2>
        <SyncHistoryTable />
      </div>
    </div>
  );
};
