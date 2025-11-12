/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'heading-primary': 'var(--neutral-900)',
        'heading-secondary': 'var(--neutral-700)',
        'body': 'var(--neutral-600)',
        'text-inverted': 'var(--neutral-0)',
        'disabled': 'var(--neutral-300)',
        'error': 'var(--error-600)',
        'placeholder': 'var(--neutral-500)',
        'background-primary': 'var(--neutral-0)',
        'background-secondary': 'var(--neutral-50)',
        'background-brand': 'var(--brand-50)',
        'background-error': 'var(--error-50)',
        'border-primary': 'var(--neutral-300)',
        'border-secondary': 'var(--neutral-200)',
        'border-brand': 'var(--brand-500)',
        'border-error': 'var(--error-600)',
        brand: {
          50: 'var(--brand-50)', 100: 'var(--brand-100)', 200: 'var(--brand-200)',
          300: 'var(--brand-300)', 400: 'var(--brand-400)', 500: 'var(--brand-500)',
          600: 'var(--brand-600)', 700: 'var(--brand-700)', 800: 'var(--brand-800)', 900: 'var(--brand-900)',
        },
        neutral: {
          0: 'var(--neutral-0)', 50: 'var(--neutral-50)', 100: 'var(--neutral-100)',
          200: 'var(--neutral-200)', 300: 'var(--neutral-300)', 400: 'var(--neutral-400)',
          500: 'var(--neutral-500)', 600: 'var(--neutral-600)', 700: 'var(--neutral-700)',
          800: 'var(--neutral-800)', 900: 'var(--neutral-900)',
        },
        error: {
          50: 'var(--error-50)', 100: 'var(--error-100)', 200: 'var(--error-200)',
          300: 'var(--error-300)', 400: 'var(--error-400)', 500: 'var(--error-500)',
          600: 'var(--error-600)', 700: 'var(--error-700)', 800: 'var(--error-800)', 900: 'var(--error-900)',
        },
        success: {
          50: 'var(--success-50)', 100: 'var(--success-100)', 200: 'var(--success-200)',
          300: 'var(--success-300)', 400: 'var(--success-400)', 500: 'var(--success-500)',
          600: 'var(--success-600)', 700: 'var(--success-700)', 800: 'var(--success-800)', 900: 'var(--success-900)',
        },
      },
      spacing: {
        xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', '2xl': '48px', '3xl': '64px',
      },
      fontSize: {
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['20px', { lineHeight: '30px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '38px' }],
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        card: '0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px',
      },
    },
  },
  plugins: [],
};
