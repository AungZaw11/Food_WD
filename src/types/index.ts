export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  loginAttempts: number;
  lockoutTime: number | null;
}
export interface Recipe {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  image: string;
  createdBy: string;
  cuisine?: string;
  diet?: string;
}
export interface CommunityRecipe {
  id: string;
  recipeId: string;
  submittedBy: string;
  comments: string;
  submittedAt: string;
}
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}