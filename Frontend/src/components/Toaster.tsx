import { Toaster } from 'react-hot-toast'

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        duration: 4000,
        style: {
          background: '#1f2937',
          color: '#f3f4f6',
          borderRadius: '0.5rem',
          fontSize: '0.875rem',
          padding: '16px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        },
        success: {
          duration: 3000,
          style: {
            background: '#065f46',
            color: '#d1fae5',
          },
        },
        error: {
          duration: 4000,
          style: {
            background: '#7f1d1d',
            color: '#fee2e2',
          },
        },
      }}
    />
  )
}
