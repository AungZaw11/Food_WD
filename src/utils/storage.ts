import { User, Recipe, CommunityRecipe, ContactMessage } from '../types';

// Users
export const getUsers = (): User[] => {
  const users = localStorage.getItem('foodfusion_users');
  return users ? JSON.parse(users) : [];
};
export const saveUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('foodfusion_users', JSON.stringify(users));
};
export const updateUser = (userId: string, updates: Partial<User>): void => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = {
      ...users[index],
      ...updates
    };
    localStorage.setItem('foodfusion_users', JSON.stringify(users));
  }
};
export const getUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
};

// Recipes
export const getRecipes = (): Recipe[] => {
  const recipes = localStorage.getItem('foodfusion_recipes');
  if (!recipes) {
    // Initialize with sample recipes
    const sampleRecipes: Recipe[] = [{
      id: '1',
      title: 'Mediterranean Quinoa Bowl',
      category: 'Main Course',
      difficulty: 'Easy',
      description: 'A healthy and colorful bowl packed with Mediterranean flavors, featuring quinoa, fresh vegetables, olives, and feta cheese.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
      createdBy: 'admin',
      cuisine: 'Mediterranean',
      diet: 'Vegetarian'
    }, {
      id: '2',
      title: 'Thai Green Curry',
      category: 'Main Course',
      difficulty: 'Medium',
      description: 'Aromatic and spicy Thai curry with coconut milk, vegetables, and your choice of protein.',
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800',
      createdBy: 'admin',
      cuisine: 'Thai',
      diet: 'Gluten-Free'
    }, {
      id: '3',
      title: 'Classic Chocolate Chip Cookies',
      category: 'Dessert',
      difficulty: 'Easy',
      description: 'Soft, chewy cookies loaded with chocolate chips. Perfect for any occasion.',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800',
      createdBy: 'admin',
      cuisine: 'American',
      diet: 'Vegetarian'
    }, {
      id: '4',
      title: 'Sushi Rolls',
      category: 'Main Course',
      difficulty: 'Hard',
      description: 'Traditional Japanese sushi rolls with fresh fish, vegetables, and perfectly seasoned rice.',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800',
      createdBy: 'admin',
      cuisine: 'Japanese',
      diet: 'Pescatarian'
    }, {
      id: '5',
      title: 'Avocado Toast',
      category: 'Breakfast',
      difficulty: 'Easy',
      description: 'Simple yet delicious avocado toast with a perfectly poached egg and seasonings.',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800',
      createdBy: 'admin',
      cuisine: 'Modern',
      diet: 'Vegetarian'
    }, {
      id: '6',
      title: 'Beef Tacos',
      category: 'Main Course',
      difficulty: 'Medium',
      description: 'Flavorful Mexican tacos with seasoned beef, fresh toppings, and homemade salsa.',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
      createdBy: 'admin',
      cuisine: 'Mexican',
      diet: 'Gluten-Free'
    }];
    localStorage.setItem('foodfusion_recipes', JSON.stringify(sampleRecipes));
    return sampleRecipes;
  }
  return JSON.parse(recipes);
};
export const saveRecipe = (recipe: Recipe): void => {
  const recipes = getRecipes();
  recipes.push(recipe);
  localStorage.setItem('foodfusion_recipes', JSON.stringify(recipes));
};

// Community Recipes
export const getCommunityRecipes = (): CommunityRecipe[] => {
  const recipes = localStorage.getItem('foodfusion_community_recipes');
  return recipes ? JSON.parse(recipes) : [];
};
export const saveCommunityRecipe = (recipe: CommunityRecipe): void => {
  const recipes = getCommunityRecipes();
  recipes.push(recipe);
  localStorage.setItem('foodfusion_community_recipes', JSON.stringify(recipes));
};

// Contact Messages
export const saveContactMessage = (message: ContactMessage): void => {
  const messages = localStorage.getItem('foodfusion_contact_messages');
  const allMessages = messages ? JSON.parse(messages) : [];
  allMessages.push(message);
  localStorage.setItem('foodfusion_contact_messages', JSON.stringify(allMessages));
};

// Current User Session
export const setCurrentUser = (userId: string): void => {
  localStorage.setItem('foodfusion_current_user', userId);
};
export const getCurrentUser = (): User | null => {
  const userId = localStorage.getItem('foodfusion_current_user');
  if (!userId) return null;
  return getUsers().find(u => u.id === userId) || null;
};
export const clearCurrentUser = (): void => {
  localStorage.removeItem('foodfusion_current_user');
};