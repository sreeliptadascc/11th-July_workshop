export interface Host {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  expertise: string[];
}

export interface ProblemOption {
  id: string;
  label: string;
  category: 'branding' | 'ads' | 'ai' | 'seo' | 'strategy';
}

export interface RegistrationData {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  selectedProblems: string[];
  passType: 'premium' | 'cofounder';
}

export interface ActionPlan {
  analysis: string;
  actionSteps: string[];
  hotseatQuestion: string;
}

export interface Ticket {
  ticketId: string;
  attendeeName: string;
  email: string;
  phone: string;
  companyName: string;
  selectedProblems: string[];
  passType: 'premium' | 'cofounder';
  pricePaid: number;
  qrCodeUrl: string;
  registeredAt: string;
  actionPlan?: ActionPlan;
}
