import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68ec5a7712e4d9c5e3485a52", 
  requiresAuth: true // Ensure authentication is required for all operations
});
