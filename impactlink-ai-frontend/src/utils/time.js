/**
 * Time and Date Utility Functions
 * Used across the application for consistent timestamp formatting
 */

/**
 * Convert ISO datetime to relative time (e.g., "2 hours ago")
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Relative time string
 */
export const timeAgo = (date) => {
  if (!date) return 'Recently';
  
  const now = new Date();
  const then = new Date(date);
  const seconds = Math.floor((now - then) / 1000);

  let interval = seconds / 31536000; // years
  if (interval > 1) return Math.floor(interval) + ' year' + (interval > 2 ? 's' : '') + ' ago';

  interval = seconds / 2592000; // months
  if (interval > 1) return Math.floor(interval) + ' month' + (interval > 2 ? 's' : '') + ' ago';

  interval = seconds / 604800; // weeks
  if (interval > 1) return Math.floor(interval) + ' week' + (interval > 2 ? 's' : '') + ' ago';

  interval = seconds / 86400; // days
  if (interval > 1) return Math.floor(interval) + ' day' + (interval > 2 ? 's' : '') + ' ago';

  interval = seconds / 3600; // hours
  if (interval > 1) return Math.floor(interval) + ' hour' + (interval > 2 ? 's' : '') + ' ago';

  interval = seconds / 60; // minutes
  if (interval > 1) return Math.floor(interval) + ' minute' + (interval > 2 ? 's' : '') + ' ago';

  if (seconds < 60) return 'Just now';
  
  return 'Recently';
};

/**
 * Format date as full readable string (e.g., "January 15, 2024 at 2:30 PM")
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Formatted date string
 */
export const formatFullDate = (date) => {
  if (!date) return 'Unknown date';
  
  const d = new Date(date);
  
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  
  return d.toLocaleDateString('en-US', options);
};

/**
 * Format date as short string (e.g., "Jan 15, 2024")
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Short formatted date string
 */
export const formatShortDate = (date) => {
  if (!date) return 'Unknown date';
  
  const d = new Date(date);
  
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };
  
  return d.toLocaleDateString('en-US', options);
};

/**
 * Format date as time only (e.g., "2:30 PM")
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Time string
 */
export const formatTime = (date) => {
  if (!date) return 'Unknown time';
  
  const d = new Date(date);
  
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

/**
 * Format date as date and time (e.g., "Jan 15 at 2:30 PM")
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Date and time string
 */
export const formatDateAndTime = (date) => {
  if (!date) return 'Unknown date';
  
  const d = new Date(date);
  
  const dateStr = d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
  
  const timeStr = d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  return `${dateStr} at ${timeStr}`;
};

/**
 * Check if date is today
 * @param {string|Date} date - ISO date string or Date object
 * @returns {boolean} True if date is today
 */
export const isToday = (date) => {
  const d = new Date(date);
  const today = new Date();
  
  return d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
};

/**
 * Check if date is yesterday
 * @param {string|Date} date - ISO date string or Date object
 * @returns {boolean} True if date is yesterday
 */
export const isYesterday = (date) => {
  const d = new Date(date);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  return d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
};

/**
 * Format date intelligently based on how old it is
 * Today: "2:30 PM"
 * Yesterday: "Yesterday at 2:30 PM"
 * This year: "Jan 15 at 2:30 PM"
 * Other: "Jan 15, 2023"
 * @param {string|Date} date - ISO date string or Date object
 * @returns {string} Intelligently formatted date string
 */
export const formatSmartDate = (date) => {
  if (!date) return 'Unknown date';
  
  const d = new Date(date);
  
  if (isToday(date)) {
    return formatTime(date);
  }
  
  if (isYesterday(date)) {
    return `Yesterday at ${formatTime(date)}`;
  }
  
  if (d.getFullYear() === new Date().getFullYear()) {
    return formatDateAndTime(date);
  }
  
  return formatShortDate(date);
};

/**
 * Get time difference between two dates in human readable format
 * @param {string|Date} startDate - Start date
 * @param {string|Date} endDate - End date
 * @returns {string} Human readable duration (e.g., "2 hours 30 minutes")
 */
export const formatDuration = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  let seconds = Math.floor((end - start) / 1000);
  
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  
  const minutes = Math.floor(seconds / 60);
  
  const parts = [];
  
  if (days > 0) parts.push(`${days} day${days > 1 ? 's' : ''}`);
  if (hours > 0) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
  if (minutes > 0) parts.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
  
  return parts.join(' ') || 'Just now';
};

/**
 * Convert ISO string to UTC timestamp for database operations
 * @param {string|Date} date - ISO date string or Date object
 * @returns {number} UTC timestamp in milliseconds
 */
export const toUTC = (date) => {
  if (!date) return new Date().getTime();
  return new Date(date).getTime();
};

/**
 * Convert UTC timestamp to ISO string
 * @param {number} timestamp - UTC timestamp in milliseconds
 * @returns {string} ISO date string
 */
export const fromUTC = (timestamp) => {
  return new Date(timestamp).toISOString();
};