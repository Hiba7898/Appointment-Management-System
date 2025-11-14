import apiClient from './apiClient';

export const authAPI = {
  login: async (email, password) => {
    try {
      const { data: users } = await apiClient.get('/users');
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error('Email ou mot de passe incorrect');
      }

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      return {
        ...userWithoutPassword,
        token: `mock-jwt-token-${user.id}`,
      };
    } catch (error) {
      throw error;
    }
  },

  register: async (name, email, password) => {
    try {
      // Check if user already exists
      const { data: users } = await apiClient.get('/users');
      const existingUser = users.find((u) => u.email === email);

      if (existingUser) {
        throw new Error('Un utilisateur avec cet email existe déjà');
      }

      // Create new user
      const newUser = {
        name,
        email,
        password,
        role: 'user',
      };

      const { data: createdUser } = await apiClient.post('/users', newUser);
      const { password: _, ...userWithoutPassword } = createdUser;

      return {
        ...userWithoutPassword,
        token: `mock-jwt-token-${createdUser.id}`,
      };
    } catch (error) {
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      if (!user) throw new Error('Non authentifié');

      const { data } = await apiClient.get(`/users/${user.id}`);
      return data;
    } catch (error) {
      throw error;
    }
  },
};