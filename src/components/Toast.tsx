import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toast, clearToast } = useApp();
  if (!toast) return null;

  const Icon =
    toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;

  return (
    <div className="awm-toast" role="status" aria-live="polite">
      <Icon size={20} color="#c59b5f" />
      <span style={{ flex: 1, fontSize: 14 }}>{toast.message}</span>
      <button
        type="button"
        onClick={clearToast}
        aria-label="Dismiss notification"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
          padding: 2,
          display: 'inline-flex',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
};
