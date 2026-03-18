import React from 'react';
import styles from './ConflictField.module.css';
import { cn } from '../../lib/utils';
import { RefreshCw } from 'lucide-react';

interface ConflictFieldProps {
  id: string;
  fieldName: string;
  localValue: string;
  externalValue: string;
  selectedSource: 'local' | 'external' | null;
  onSelect: (source: 'local' | 'external') => void;
}

export const ConflictField: React.FC<ConflictFieldProps> = ({
  fieldName,
  localValue,
  externalValue,
  selectedSource,
  onSelect,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.fieldName}>{fieldName}</span>
        {selectedSource === null && (
          <span className={styles.unresolvedBadge}>Needs Resolution</span>
        )}
      </div>

      <div className={styles.comparisonGrid}>
        {/* Local Value */}
        <label
          className={cn(
            styles.valueCard,
            selectedSource === 'local' && styles.selected
          )}
        >
          <div className={styles.cardHeader}>
            <input
              type="radio"
              name={`conflict-${fieldName}`}
              checked={selectedSource === 'local'}
              onChange={() => onSelect('local')}
              className={styles.radioBtn}
            />
            <span className={styles.sourceLabel}>Keep Local Value</span>
          </div>
          <div className={styles.valueDisplay}>{localValue || <span className={styles.empty}>Empty</span>}</div>
        </label>

        <div className={styles.divider}>
          <RefreshCw size={16} className={styles.dividerIcon} />
        </div>

        {/* External Value */}
        <label
          className={cn(
            styles.valueCard,
            styles.external,
            selectedSource === 'external' && styles.selected
          )}
        >
          <div className={styles.cardHeader}>
            <input
              type="radio"
              name={`conflict-${fieldName}`}
              checked={selectedSource === 'external'}
              onChange={() => onSelect('external')}
              className={styles.radioBtn}
            />
            <span className={styles.sourceLabel}>Use External Value</span>
          </div>
          <div className={cn(styles.valueDisplay, styles.highlight)}>{externalValue || <span className={styles.empty}>Empty</span>}</div>
        </label>
      </div>
    </div>
  );
};
