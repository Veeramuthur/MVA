import { User, Plan, PromoOffer, Service, QuickAction } from '../types';

export const userData: User = {
  name: 'Veera',
  mobile: '+91 98765 43210',
};

export const planData: Plan = {
  name: 'Unlimited Pro',
  validity: '28 Days',
  dataRemaining: '12.4 GB',
  dataTotal: '1.5 GB/day',
  dataUsedPercent: 44,
};

export const promoOffer: PromoOffer = {
  id: '1',
  badge: 'HOT DEAL',
  title: 'Get 3 Months Free!',
  description: 'Upgrade to Annual Plan and save 30% on your subscription.',
  cta: 'Know More',
};

export const quickActions: QuickAction[] = [
  { id: '1', title: 'Recharge',      icon: '⚡', color: '#FF6B35' },
  { id: '2', title: 'Pay Bill',      icon: '💳', color: '#4CAF50' },
  { id: '3', title: 'Buy Data Pack', icon: '📶', color: '#2196F3' },
  { id: '4', title: 'View Usage',    icon: '📊', color: '#9C27B0' },
];

export const services: Service[] = [
  { id: '1', title: 'International Roaming', icon: '✈️', description: 'Stay connected abroad' },
  { id: '2', title: 'VoLTE Calling',         icon: '📞', description: 'Crystal clear calls' },
  { id: '3', title: 'Wi-Fi Calling',         icon: '📡', description: 'Call over Wi-Fi' },
  { id: '4', title: 'Device Protection',     icon: '🛡️', description: 'Protect your device' },
];
