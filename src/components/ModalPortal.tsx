import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

// Fixed-position portal target: no filters, transforms or backdrop-filter on
// this wrapper or any ancestor, so position: fixed stays reliable on iOS Safari.
interface ModalPortalProps {
  children: ReactNode;
  onClose: () => void;
  labelledBy?: string;
}

export function ModalPortal({ children, onClose, labelledBy }: ModalPortalProps) {
  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <div className="modal-portal" role="dialog" aria-modal="true" aria-labelledby={labelledBy} onClick={onClose}>
      {children}
    </div>,
    document.body
  );
}
