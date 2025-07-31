// FILE: backend/src/utils/generateJoinCode.js

/**
 * Generates a unique 6-character alphanumeric code.
 * This is a simple implementation; for a production system, you might want to
 * ensure the code is truly unique by checking against the database.
 */
export const generateJoinCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};