/**
 * Centralized Configuration Constants for Naqsh Multi-Speciality Hospital
 * Replace these obvious placeholder values with real hospital numbers & links.
 */

export const PHONE = '+91 98765 43210';
export const PHONE_RAW = '+919876543210';
export const EMERGENCY_PHONE = '+91 98765 43210';
export const EMERGENCY_PHONE_RAW = '+919876543210';
export const WHATSAPP_NUMBER = '919876543210';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Naqsh+Multi-Speciality+Hospital+Ali+Nagar+Colony+Anisabad+Patna+800002';
export const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Ali+Nagar+Colony,+Anisabad,+Patna,+Bihar+800002&output=embed';

// "Mist & Light" Hero Constants
export const PHOTO_FOCUS = '60% 35%';
export const MIST_REST_START = 0.62;
export const LIGHT_ORIGIN = '82% 6%';

// Lit windows & entrance glow regions in percent of the building photo (1485 x 1536)
export const WINDOW_GLOWS = [
  // First-floor warm lit windows (center-right, beside the blue board)
  { x: 50.5, y: 59.5, w: 6.3, h: 6.8 },
  { x: 57.1, y: 59.3, w: 5.7, h: 6.8 },
  // Ground-floor left reception / OPD lit glass bay
  { x: 17.6, y: 78.8, w: 22.8, h: 8.8 },
  // Ground-floor main glass entrance below red NAQSH sign
  { x: 47.6, y: 80.2, w: 17.0, h: 13.2 },
  // Ground-floor right warm window below the department board
  { x: 71.8, y: 83.2, w: 15.8, h: 7.4 },
];

export default {
  PHONE,
  PHONE_RAW,
  EMERGENCY_PHONE,
  EMERGENCY_PHONE_RAW,
  WHATSAPP_NUMBER,
  MAPS_URL,
  MAPS_EMBED_URL,
  PHOTO_FOCUS,
  MIST_REST_START,
  LIGHT_ORIGIN,
  WINDOW_GLOWS,
};
