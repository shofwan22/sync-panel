import React from 'react';
import styles from './SyncHistoryTable.module.css';
import { Badge } from '../ui/Badge/Badge';
import { CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { type SyncStatus } from '../../types/integration';

interface SyncEvent {
  id: string;
  timestamp: string;
  status: SyncStatus;
  changes: number;
  version: number;
}

const mockHistory: SyncEvent[] = [
  { id: 'ev_001', timestamp: 'Oct 24, 2023 10:45 AM', status: 'synced', changes: 12, version: 128 },
  { id: 'ev_002', timestamp: 'Oct 24, 2023 10:30 AM', status: 'conflict', changes: 1, version: 127 },
  { id: 'ev_003', timestamp: 'Oct 23, 2023 04:15 PM', status: 'synced', changes: 45, version: 126 },
  { id: 'ev_004', timestamp: 'Oct 22, 2023 09:00 AM', status: 'error', changes: 0, version: 125 },
];

export const SyncHistoryTable: React.FC = () => {
  const getStatusBadge = (status: SyncStatus) => {
    switch (status) {
      case 'synced':
        return <Badge variant="success" className={styles.badge}><CheckCircle2 size={12} className={styles.icon} /> Success</Badge>;
      case 'syncing':
        return <Badge variant="info" className={styles.badge}><RefreshCw size={12} className={styles.icon} /> In Progress</Badge>;
      case 'conflict':
        return <Badge variant="warning" className={styles.badge}><AlertCircle size={12} className={styles.icon} /> Conflict (Resolved)</Badge>;
      case 'error':
        return <Badge variant="error" className={styles.badge}><AlertCircle size={12} className={styles.icon} /> Failed</Badge>;
    }
  };

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Date & Time</th>
            <th className={styles.th}>Status</th>
            <th className={styles.th}>Version</th>
            <th className={styles.th}>Summary</th>
          </tr>
        </thead>
        <tbody>
          {mockHistory.map((event) => (
            <tr key={event.id}>
              <td>{event.timestamp}</td>
              <td>{getStatusBadge(event.status)}</td>
              <td>{event.changes} records</td>
              <td className={styles.mono}>v{event.version}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
