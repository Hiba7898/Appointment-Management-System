import apiClient from './apiClient';
import moment from 'moment';

export const appointmentsAPI = {
  getAll: async () => {
    try {
      const { data } = await apiClient.get('/appointments');
      return data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const { data } = await apiClient.get(`/appointments/${id}`);
      return data;
    } catch (error) {
      throw error;
    }
  },

  create: async (appointmentData) => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      
      // Get service info to calculate end time
      const { data: services } = await apiClient.get('/services');
      const service = services.find(s => s.slug === appointmentData.service);
      const duration = service?.duration || 60;

      // Format dates for calendar
      const startDateTime = moment(`${appointmentData.date} ${appointmentData.time}`);
      const endDateTime = startDateTime.clone().add(duration, 'minutes');

      const newAppointment = {
        ...appointmentData,
        userId: user?.id,
        start: startDateTime.format(),
        end: endDateTime.format(),
        title: `${appointmentData.fullName} - ${service?.name || appointmentData.service}`,
        createdAt: moment().format(),
      };

      const { data } = await apiClient.post('/appointments', newAppointment);
      return data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, appointmentData) => {
    try {
      // Get service info to calculate end time
      const { data: services } = await apiClient.get('/services');
      const service = services.find(s => s.slug === appointmentData.service);
      const duration = service?.duration || 60;

      // Format dates for calendar
      const startDateTime = moment(`${appointmentData.date} ${appointmentData.time}`);
      const endDateTime = startDateTime.clone().add(duration, 'minutes');

      const updatedAppointment = {
        ...appointmentData,
        start: startDateTime.format(),
        end: endDateTime.format(),
        title: `${appointmentData.fullName} - ${service?.name || appointmentData.service}`,
      };

      const { data } = await apiClient.put(`/appointments/${id}`, updatedAppointment);
      return data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await apiClient.delete(`/appointments/${id}`);
      return { success: true };
    } catch (error) {
      throw error;
    }
  },

  getByDateRange: async (start, end) => {
    try {
      const { data } = await apiClient.get('/appointments', {
        params: {
          start_gte: start,
          end_lte: end,
        },
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  getByStatus: async (status) => {
    try {
      const { data } = await apiClient.get('/appointments', {
        params: { status },
      });
      return data;
    } catch (error) {
      throw error;
    }
  },
};