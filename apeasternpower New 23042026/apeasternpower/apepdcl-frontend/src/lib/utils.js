import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount) {
  const num = parseFloat(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export function getStatusColor(status) {
  const s = (status || '').toUpperCase();
  if (['L', 'LIVE', 'ACTIVE', 'CONNECTED'].includes(s)) return 'success';
  if (['U', 'UNDER DISCONNECTION', 'DISCONNECTION'].includes(s)) return 'warning';
  if (['S', 'SURRENDERED', 'F', 'FINAL', 'DISCONNECTED'].includes(s)) return 'danger';
  return 'neutral';
}

export function getStatusLabel(status) {
  const map = {
    L: 'Live', LIVE: 'Live', ACTIVE: 'Live',
    U: 'Under Disconnection', 'UNDER DISCONNECTION': 'Under Disconnection',
    S: 'Surrendered',
    F: 'Disconnected', FINAL: 'Disconnected',
    C: 'Connected',
  };
  return map[(status || '').toUpperCase()] || status || 'Unknown';
}

export function maskMobile(mobile) {
  if (!mobile) return '—';
  const s = String(mobile);
  return s.length >= 10 ? `${s.slice(0, 2)}****${s.slice(-4)}` : '****';
}
