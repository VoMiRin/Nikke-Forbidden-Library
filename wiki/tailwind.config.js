import shared from '../tailwind.config.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [shared],
  content: {
    relative: true,
    files: ['./index.html', './src/**/*.{ts,tsx}', '../components/shared/*.tsx', '../components/UpdateNotice.tsx'],
  },
};
