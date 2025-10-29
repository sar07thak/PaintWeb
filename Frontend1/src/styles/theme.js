// Centralized Theme Configuration for PaintWeb
// This file contains all design tokens for consistent UI across the application

export const colors = {
  // Primary Brand Colors
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
  },

  // Secondary Colors
  secondary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },

  // Neutral Colors
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Status Colors
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
  },

  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
  },

  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },

  info: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  },
};

// Gradient Configurations
export const gradients = {
  // Primary gradients for buttons, headers, etc.
  primary: 'bg-gradient-to-r from-indigo-600 via-indigo-600 to-blue-600',
  primaryHover: 'hover:from-indigo-700 hover:via-indigo-700 hover:to-blue-700',

  // Background gradients
  backgroundLight: 'bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50',
  backgroundCard: 'bg-gradient-to-br from-white via-gray-50 to-gray-50',

  // Admin specific
  adminSidebar: 'bg-gradient-to-b from-gray-800 via-gray-850 to-gray-900',
  adminHeader: 'bg-gradient-to-r from-indigo-600 via-indigo-600 to-blue-600',

  // Text gradients
  textPrimary: 'bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent',
};

// Component Styling Presets
export const components = {
  // Buttons
  button: {
    primary: `${gradients.primary} ${gradients.primaryHover} text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5`,
    secondary: 'bg-white text-indigo-600 border-2 border-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-all duration-200',
    ghost: 'bg-transparent text-indigo-600 font-semibold hover:bg-indigo-50 rounded-lg transition-all duration-200',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200',
  },

  // Cards
  card: {
    base: 'bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200',
    elevated: 'bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100',
    flat: 'bg-white rounded-lg border border-gray-200 hover:border-indigo-300 transition-all duration-200',
  },

  // Inputs
  input: {
    base: 'rounded-lg block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200',
    error: 'border-red-500 focus:ring-red-500 focus:border-red-500',
    success: 'border-green-500 focus:ring-green-500 focus:border-green-500',
  },

  // Badges/Pills
  badge: {
    primary: 'px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-semibold',
    success: 'px-3 py-1.5 rounded-full bg-green-100 text-green-800 border border-green-200 text-xs font-semibold',
    warning: 'px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200 text-xs font-semibold',
    error: 'px-3 py-1.5 rounded-full bg-red-100 text-red-800 border border-red-200 text-xs font-semibold',
    info: 'px-3 py-1.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-xs font-semibold',
  },

  // Headers/Sections
  pageHeader: 'mb-8',
  sectionTitle: 'text-3xl font-bold text-gray-900 mb-2',
  sectionSubtitle: 'text-gray-600 text-base',
};

// Spacing Scale
export const spacing = {
  xs: 'p-2',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',

  // Responsive padding
  responsive: {
    sm: 'p-4 sm:p-6',
    md: 'p-4 sm:p-6 lg:p-8',
    lg: 'p-6 sm:p-8 lg:p-10',
  },

  // Gap
  gap: {
    xs: 'gap-2',
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  },
};

// Border Radius
export const borderRadius = {
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
  full: 'rounded-full',
};

// Shadows
export const shadows = {
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',

  // Hover shadows
  hover: {
    sm: 'hover:shadow-md',
    md: 'hover:shadow-lg',
    lg: 'hover:shadow-xl',
  },
};

// Typography
export const typography = {
  heading: {
    h1: 'text-4xl sm:text-5xl font-extrabold',
    h2: 'text-3xl sm:text-4xl font-bold',
    h3: 'text-2xl sm:text-3xl font-bold',
    h4: 'text-xl sm:text-2xl font-semibold',
    h5: 'text-lg sm:text-xl font-semibold',
    h6: 'text-base sm:text-lg font-semibold',
  },

  body: {
    large: 'text-lg',
    base: 'text-base',
    small: 'text-sm',
    xs: 'text-xs',
  },

  weight: {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
  },
};

// Layout
export const layout = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  containerFluid: 'w-full px-4 sm:px-6 lg:px-8',
  page: 'min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50',
  section: 'py-8 sm:py-12 lg:py-16',
};

// Grid Configurations
export const grid = {
  products: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4',
  cards: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
  stats: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
};

// Transitions
export const transitions = {
  fast: 'transition-all duration-150',
  base: 'transition-all duration-200',
  slow: 'transition-all duration-300',
  slowest: 'transition-all duration-500',
};

// Utility function to combine classes
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export default {
  colors,
  gradients,
  components,
  spacing,
  borderRadius,
  shadows,
  typography,
  layout,
  grid,
  transitions,
  cn,
};
