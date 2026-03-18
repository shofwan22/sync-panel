import React, { useState } from 'react';
import { Search } from 'lucide-react';
import styles from './IntegrationsList.module.css';
import { IntegrationCard } from '../../components/IntegrationCard/IntegrationCard';
import { type Integration } from '../../types/integration';

const mockIntegrations: Integration[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    provider: 'Salesforce',
    status: 'synced',
    lastSync: '17 days ago',
    version: 241,
    description: 'Sync accounts and opportunities with Salesforce CRM.'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    provider: 'HubSpot CRM',
    status: 'conflict',
    lastSync: '17 days ago',
    version: 183,
    description: 'Two-way sync for Contacts and Companies. Resolving conflicts may be required.'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    provider: 'Stripe, Inc.',
    status: 'syncing',
    lastSync: '17 days ago',
    version: 310,
    description: 'Synchronize customer payment profiles and subscription data.'
  },
  {
    id: 'slack',
    name: 'Slack',
    provider: 'Slack Technologies',
    status: 'synced',
    lastSync: '17 days ago',
    version: 125,
    description: 'Sync workspace notifications and channel alerts.'
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    provider: 'Zendesk',
    status: 'error',
    lastSync: '17 days ago',
    version: 208,
    description: 'Sync customer support tickets. Currently failing due to authentication error.'
  },
  {
    id: 'intercom',
    name: 'Intercom',
    provider: 'Intercom, Inc.',
    status: 'synced',
    lastSync: '17 days ago',
    version: 110,
    description: 'Synchronize user behaviors and messaging metrics.'
  },
  {
    id: 'jira',
    name: 'Jira Software',
    provider: 'Atlassian',
    status: 'error',
    lastSync: '17 days ago',
    version: 22,
    description: 'Test unsupported application_id error message.'
  }
];

export const IntegrationsList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIntegrations = mockIntegrations.filter(integration =>
    integration.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Integrations</h1>
          <p className={styles.subtitle}>Manage and monitor your connected integrations</p>
        </div>
        
        <div className={styles.searchContainer}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search integrations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {filteredIntegrations.length === 0 ? (
        <div className={styles.emptySearch}>
          <p>No integrations found matching "{searchQuery}"</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredIntegrations.map((integration) => (
            <IntegrationCard key={integration.id} integration={integration} />
          ))}
        </div>
      )}
    </div>
  );
};
