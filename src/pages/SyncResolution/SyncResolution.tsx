import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import styles from './SyncResolution.module.css';
import { Button } from '../../components/ui/Button/Button';
import { Spinner } from '../../components/ui/Spinner/Spinner';
import { ConflictField } from '../../components/ConflictField/ConflictField';
import { fetchSyncData } from '../../services/api';
import { type SyncApiResponse, type SyncChange } from '../../types/integration';
import { ArrowLeft, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const SyncResolution: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize with the payload from Navigation state, if we have it!
  const [data, setData] = useState<SyncApiResponse | null>(location.state?.syncData || null);
  
  const [loading, setLoading] = useState(!location.state?.syncData);
  const [error, setError] = useState<string | null>(null);
  const [resolutions, setResolutions] = useState<Record<string, 'local' | 'external'>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  useEffect(() => {
    if (data) return; // Ignore if data is already provided via Route State
    
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetchSyncData(id || 'hubspot');
        setData(response);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unexpected error occurred while fetching sync data.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, data]);

  const handleSelectResolution = (changeId: string, source: 'local' | 'external') => {
    setResolutions((prev) => ({
      ...prev,
      [changeId]: source,
    }));
  };

  const changes = data?.data?.sync_approval?.changes || [];
  const allResolved = changes.length > 0 && Object.keys(resolutions).length === changes.length;

  const handleApproveSync = () => {
    setIsSyncing(true);
    // Simulate API call to approve sync
    setTimeout(() => {
      setIsSyncing(false);
      setSyncSuccess(true);
    }, 1500);
  };

  if (loading) {
    return (
      <div className={styles.centerContainer}>
        <Spinner size="lg" />
        <p className={styles.loadingText}>Analyzing incoming data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.centerContainer}>
        <div className={styles.errorBox}>
          <AlertTriangle size={32} className={styles.errorIcon} />
          <h2 className={styles.errorTitle}>Sync Failed to Initialize</h2>
          <p className={styles.errorMessage}>{error}</p>
          <Button onClick={() => window.location.reload()} variant="secondary">
            Retry Connection
          </Button>
        </div>
      </div>
    );
  }

  if (syncSuccess) {
    return (
      <div className={styles.centerContainer}>
        <div className={styles.successBox}>
          <CheckCircle2 size={48} className={styles.successIcon} />
          <h2 className={styles.successTitle}>Sync Completed Successfully</h2>
          <p className={styles.successMessage}>
            All conflicts have been resolved and the data has been merged.
          </p>
          <Button onClick={() => navigate(`/integrations/${id}`)}>
            Return to Integration
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate(`/integrations/${id}`)}>
          <ArrowLeft size={16} /> Cancel Sync
        </button>
        <div className={styles.headerRow}>
          <div>
            <h1 className={styles.title}>Review Incoming Changes</h1>
            <p className={styles.subtitle}>
              {data?.data?.sync_approval?.application_name} wants to update records. Please review and resolve conflicts.
            </p>
          </div>
          <Button 
            onClick={handleApproveSync} 
            disabled={!allResolved || isSyncing}
            isLoading={isSyncing}
          >
            Approve & Merge
          </Button>
        </div>
      </header>

      {changes.length === 0 ? (
        <div className={styles.emptyState}>
          <CheckCircle2 size={32} className={styles.successIcon} />
          <h3>No Conflicts Detected</h3>
          <p>Your local data is fully in sync with the external service.</p>
        </div>
      ) : (
        <div className={styles.conflictsList}>
          {changes.map((change: SyncChange) => (
            <ConflictField
              key={change.id}
              id={change.id}
              fieldName={change.field_name}
              localValue={change.current_value}
              externalValue={change.new_value}
              selectedSource={resolutions[change.id] || null}
              onSelect={(source) => handleSelectResolution(change.id, source)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
