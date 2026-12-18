'use client';

import * as React from 'react';

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'teal' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  danger?: boolean;
  isLoading?: boolean;
}

export function Button({
  className,
  variant = 'default',
  size = 'md',
  danger = false,
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const effectiveVariant = danger ? 'danger' : variant;
  const base =
    'inline-flex items-center justify-center rounded-md border font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-offset-2';
  const sizes: Record<string, string> = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };
  const variants: Record<string, string> = {
    default: 'bg-slate-700 text-white border-slate-600 hover:bg-slate-600 focus:ring-slate-500',
    teal: 'bg-teal-500 text-white border-teal-500 hover:bg-teal-600 focus:ring-teal-400',
    danger: 'bg-red-600 text-white border-red-600 hover:bg-red-700 focus:ring-red-400',
    ghost: 'bg-transparent text-slate-300 border-transparent hover:bg-slate-800 focus:ring-slate-700',
  };
  return (
    <button
      className={cn(
        base,
        sizes[size],
        variants[effectiveVariant],
        isLoading ? 'opacity-70 cursor-wait' : '',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        children
      )}
    </button>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={cn('mb-4', className)}>
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className="w-full rounded border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-colors"
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-slate-800 rounded-lg border border-slate-600 shadow-2xl z-10 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-slate-600">
          <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <span className="sr-only">Tutup</span>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        </div>
        <div className="p-4 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  danger = false,
}: ConfirmModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-800 rounded-lg border border-slate-600 shadow-2xl z-10">
        <div className="p-4 border-b border-slate-600">
          <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        </div>
        <div className="p-4 text-slate-300">{message}</div>
        <div className="flex justify-end gap-2 p-4 border-t border-slate-600">
          <Button variant="ghost" onClick={onClose}>
            {cancelText}
          </Button>
          <Button variant={danger ? 'danger' : 'teal'} onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'error' | 'warn';
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'pointer-events-auto flex items-center gap-3 rounded border px-4 py-3 text-sm shadow-lg transform transition-all',
            t.type === 'error'
              ? 'border-red-500 bg-red-900/90 text-red-100'
              : t.type === 'warn'
                ? 'border-amber-500 bg-amber-900/90 text-amber-100'
                : 'border-teal-500 bg-teal-900/90 text-teal-100'
          )}
        >
          <span className="font-medium">{t.message}</span>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => onRemove(t.id)}>
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        </div>
      ))}
    </div>
  );
}

export function useToasts() {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const add = React.useCallback((message: string, type?: Toast['type']) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
    return id;
  }, []);
  const remove = React.useCallback((id: string) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);
  return { toasts, add, remove };
}

export function Table({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded border border-slate-600 bg-slate-800/50">
      <table className={cn('w-full text-left text-sm', className)}>{children}</table>
    </div>
  );
}

export function Th({ className, children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        'px-4 py-3 border-b border-slate-600 bg-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider',
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function Td({ className, children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-3 border-b border-slate-600 text-slate-200', className)} {...props}>
      {children}
    </td>
  );
}

export function Tr({ className, children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn('border-b border-slate-700', className)} {...props}>
      {children}
    </tr>
  );
}

interface BadgeProps {
  variant?: 'default' | 'teal' | 'amber' | 'red';
  children: React.ReactNode;
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-slate-700 text-slate-200 border-slate-600',
    teal: 'bg-teal-500/20 text-teal-200 border-teal-500/30',
    amber: 'bg-amber-500/20 text-amber-200 border-amber-500/30',
    red: 'bg-red-500/20 text-red-200 border-red-500/30',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold', variants[variant])}>
      {children}
    </span>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return <div className={cn('rounded-xl border border-slate-600 bg-slate-800 p-6', className)}>{children}</div>;
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  color?: 'teal' | 'amber' | 'red' | 'slate';
}

export function StatCard({ title, value, subtitle, color = 'teal' }: StatCardProps) {
  const colors: Record<string, string> = {
    teal: 'text-teal-400 border-teal-500/20',
    amber: 'text-amber-400 border-amber-500/20',
    red: 'text-red-400 border-red-500/20',
    slate: 'text-slate-400 border-slate-500/20',
  };
  return (
    <div className="rounded-lg border border-slate-600 p-4 bg-slate-800/50">
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <div className="mt-1 flex items-baseline">
        <span className={cn('text-2xl font-bold', colors[color])}>{value}</span>
      </div>
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
    </div>
  );
}
