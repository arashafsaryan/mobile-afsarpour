'use client';

import { AlertTriangle, Trash2 } from 'lucide-react';
import AdminModal from '@/components/admin/ui/AdminModal/AdminModal';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import styles from './AdminConfirmDialog.module.css';

/** Confirmation dialog for destructive or important actions. */
export default function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'تأیید',
  cancelLabel = 'انصراف',
  tone = 'danger',
  loading = false,
  onConfirm,
  onClose,
  children = null,
}) {
  const Icon = tone === 'danger' ? Trash2 : AlertTriangle;

  return (
    <AdminModal
      open={open}
      onClose={loading ? () => {} : onClose}
      title={title}
      size="sm"
      footer={
        <>
          <AdminButton variant="secondary" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </AdminButton>
          <AdminButton
            variant={tone === 'danger' ? 'danger' : 'primary'}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </AdminButton>
        </>
      }
    >
      <div className={styles.content}>
        <span
          className={`${styles.icon} ${tone === 'danger' ? styles.iconDanger : ''}`}
          aria-hidden="true"
        >
          <Icon size={22} strokeWidth={1.9} />
        </span>
        <div className={styles.text}>
          {description ? <div className={styles.description}>{description}</div> : null}
          {children}
        </div>
      </div>
    </AdminModal>
  );
}
