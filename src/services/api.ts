import { type SyncApiResponse } from '../types/integration';

const API_URL = 'https://portier-takehometest.onrender.com/api/v1/data/sync';

export const fetchSyncData = async (applicationId = 'hubspot'): Promise<SyncApiResponse> => {
  const url = new URL(API_URL);
  url.searchParams.append('application_id', applicationId);

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    let errorMsg = `Sync Error: HTTP Status ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMsg = errorData.message;
      }
    } catch {
      // JSON parsing failed, fallback to default logic
      if (response.status >= 400 && response.status < 500) {
        errorMsg = `Configuration Error (${response.status}): The integration might be misconfigured.`;
      } else if (response.status === 502) {
        errorMsg = 'Gateway Error (502): The external service is currently unreachable.';
      } else if (response.status >= 500) {
        errorMsg = `Server Error (${response.status}): An internal server error occurred.`;
      }
    }
    throw new Error(errorMsg);
  }

  const data: SyncApiResponse = await response.json();
  return data;
};
