export interface User {
  name: string;
  mobile: string;
}

export interface Plan {
  name: string;
  validity: string;
  dataRemaining: string;
  dataTotal: string;
  dataUsedPercent: number;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
}

export interface PromoOffer {
  id: string;
  badge: string;
  title: string;
  description: string;
  cta: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
}
