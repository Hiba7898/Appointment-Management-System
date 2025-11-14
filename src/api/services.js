import apiClient from './apiClient';

export const servicesAPI = {
  getAll: async () => {
    try {
      const { data } = await apiClient.get('/services');
      return data;
    } catch (error) {
      throw error;
    }
  },

  getActive: async () => {
    try {
      const { data } = await apiClient.get('/services', {
        params: { active: true },
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const { data } = await apiClient.get(`/services/${id}`);
      return data;
    } catch (error) {
      throw error;
    }
  },

  create: async (serviceData) => {
    try {
      const { data } = await apiClient.post('/services', serviceData);
      return data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, serviceData) => {
    try {
      const { data } = await apiClient.put(`/services/${id}`, serviceData);
      return data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await apiClient.delete(`/services/${id}`);
      return { success: true };
    } catch (error) {
      throw error;
    }
  },

  toggleActive: async (id, active) => {
    try {
      const { data } = await apiClient.patch(`/services/${id}`, { active });
      return data;
    } catch (error) {
      throw error;
    }
  },
};