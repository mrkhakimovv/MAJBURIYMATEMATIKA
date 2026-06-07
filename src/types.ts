export interface User {
  id: number;
  telegramId?: string;
  username?: string;
  appUsername: string;
  fullName: string;
  phone: string;
  isAdmin: boolean;
  totalCorrect: number;
  totalTests: number;
  timeSpent: number;
  avatarData?: string | null;
  lastNameUpdatedAt?: number;
  lastUsernameUpdatedAt?: number;
  createdAt: number;
}

export interface Question {
  id: number;
  text: string;
  imageData?: string | null;
  options: string[]; // parsed from JSON
  correctIndex: number;
  difficulty: "easy" | "medium" | "hard";
  createdAt: number;
}
