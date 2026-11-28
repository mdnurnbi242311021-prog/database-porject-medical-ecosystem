import React from 'react';
import { 
  FileText, 
  Calendar, 
  Pill, 
  FlaskConical, 
  Droplet, 
  UserPlus, 
  Activity, 
  Sparkles, 
  FolderOpen,
  Plus 
} from 'lucide-react';

export default function EmptyState({
  icon: CustomIcon,
  title,
  titleEn,
  description,
  actionText,
  actionIcon: ActionIcon = Plus,
  onAction,
  style = {}
}) {
  const IconComponent = CustomIcon || FolderOpen;

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 250, 252, 0.8) 100%)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px dashed #cbd5e1',
        textAlign: 'center',
        margin: '1rem 0',
        ...style
      }}
    >
      <div 
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #f3e8ff 0%, #ede9fe 100%)',
          color: '#7928ca',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem',
          boxShadow: '0 8px 20px rgba(121, 40, 202, 0.12)'
        }}
      >
        <IconComponent size={28} />
      </div>

      <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e1b4b', margin: '0 0 0.3rem 0' }}>
        {title} {titleEn && <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>({titleEn})</span>}
      </h4>

      {description && (
        <p style={{ fontSize: '0.84rem', color: '#64748b', maxWidth: '420px', lineHeight: 1.5, margin: '0 0 1.25rem 0' }}>
          {description}
        </p>
      )}

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="btn-primary-gradient"
          style={{
            padding: '0.55rem 1.2rem',
            borderRadius: '999px',
            fontSize: '0.82rem',
            fontWeight: '800',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            boxShadow: '0 6px 16px rgba(121, 40, 202, 0.25)'
          }}
        >
          <ActionIcon size={15} />
          <span>{actionText}</span>
        </button>
      )}
    </div>
  );
}
