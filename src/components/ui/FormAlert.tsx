import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { FormAlertProps } from '@/types/ui';

export function FormAlert({ type, message }: FormAlertProps) {
  const isSuccess = type === 'success';
  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-md border p-3.5 text-sm ${
        isSuccess
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-red-200 bg-red-50 text-red-900'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
      ) : (
        <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
      )}
      <span>{message}</span>
    </div>
  );
}
