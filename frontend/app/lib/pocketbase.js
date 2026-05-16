import PocketBase from 'pocketbase';

// We default to localhost:8090 where PocketBase runs locally
export const pb = new PocketBase(process.env.NEXT_PUBLIC_PB_URL || 'http://127.0.0.1:8090');

// Optionally, disable auto cancellation for duplicate requests if it causes issues in React strict mode
pb.autoCancellation(false);
