
export interface User {
  id: string;
  fullName: string;
  email: string;
  // Added password property to match usage in Auth.tsx mock authentication
  password?: string;
  country: string;
  mobile: string;
  referralCode: string;
  totalBalance: number;
  availableBalance: number;
  todayProfit: number;
  activeTrades: number;
  totalPartners: number;
  role: 'user' | 'admin';
  systemBanner?: string; // New: Custom message pushed by admin
}

export interface DepositAddress {
  network: string;
  address: string;
  qrCode: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  role: 'user' | 'admin' | 'bot';
}

export interface SupportThread {
  userId: string;
  userName: string;
  lastMessage: string;
  lastUpdate: number;
  messages: ChatMessage[];
  unread: boolean;
}
