export type SyncStatus = 'synced' | 'syncing' | 'conflict' | 'error';

export interface Integration {
  id: string;
  name: string;
  provider: string; /* e.g. HubSpot, Salesforce, Slack */
  status: SyncStatus;
  lastSync: string;
  version: number;
  description: string;
  logoUrl?: string;
}

export interface SyncChange {
  id: string;
  field_name: string;
  change_type: 'UPDATE' | 'CREATE' | 'DELETE';
  current_value: string;
  new_value: string;
}

export interface SyncApprovalData {
  application_name: string;
  changes: SyncChange[];
}

export interface SyncApiResponse {
  code: string;
  message: string;
  data: {
    sync_approval: SyncApprovalData;
    metadata: Record<string, unknown>;
  };
}
