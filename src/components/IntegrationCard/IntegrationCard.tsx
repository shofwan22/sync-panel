import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import styles from './IntegrationCard.module.css';
import { Badge } from '../ui/Badge/Badge';
import { RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';

import { type Integration, type SyncStatus } from '../../types/integration';

interface IntegrationCardProps {
  integration: Integration;
}

export const IntegrationCard: React.FC<IntegrationCardProps> = ({ integration }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/integrations/${integration.id}`);
  };

  const getStatusBadge = (status: SyncStatus) => {
    switch (status) {
      case 'synced':
        return <Badge variant="success" className={styles.badge}><CheckCircle2 size={12} className={styles.icon} /> Synced</Badge>;
      case 'syncing':
        return <Badge variant="info" className={styles.badge}><RefreshCw size={12} className={styles.icon} /> Syncing...</Badge>;
      case 'conflict':
        return <Badge variant="warning" className={styles.badge}><AlertCircle size={12} className={styles.icon} /> Conflict</Badge>;
      case 'error':
        return <Badge variant="error" className={styles.badge}><AlertCircle size={12} className={styles.icon} /> Error</Badge>;
    }
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.logoPlaceholder}>{integration.name.charAt(0)}</div>
          <div>
            <h3 className={styles.title}>{integration.name}</h3>
            <span className={styles.provider}>{integration.provider}</span>
          </div>
        </div>
        <div>{getStatusBadge(integration.status)}</div>
      </div>
      
      <p className={styles.description}>{integration.description}</p>
      
      <div className={styles.metadata}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Last Sync</span>
          <span className={styles.metaValue}>{integration.lastSync}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Version</span>
          <span className={styles.metaValue}>v{integration.version}</span>
        </div>
      </div>

      <div className={styles.footer}>
        <NavLink to={`/integrations/${integration.id}`} className={styles.actionLink}>
          Manage Integration
        </NavLink>
      </div>
    </div>
  );
};
