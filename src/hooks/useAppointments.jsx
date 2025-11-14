import { useState, useEffect, useCallback } from 'react';
import { appointmentsAPI } from '../api/appointments';
import toast from 'react-hot-toast';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const data = await appointmentsAPI.getAll();
      setAppointments(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      toast.error('Erreur lors du chargement des rendez-vous');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const createAppointment = async (appointmentData) => {
    try {
      const newAppointment = await appointmentsAPI.create(appointmentData);
      setAppointments((prev) => [...prev, newAppointment]);
      toast.success('Rendez-vous créé avec succès');
      return { success: true, data: newAppointment };
    } catch (err) {
      toast.error('Erreur lors de la création du rendez-vous');
      return { success: false, error: err.message };
    }
  };

  const updateAppointment = async (id, appointmentData) => {
    try {
      const updatedAppointment = await appointmentsAPI.update(id, appointmentData);
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === id ? updatedAppointment : apt))
      );
      toast.success('Rendez-vous mis à jour avec succès');
      return { success: true, data: updatedAppointment };
    } catch (err) {
      toast.error('Erreur lors de la mise à jour du rendez-vous');
      return { success: false, error: err.message };
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await appointmentsAPI.delete(id);
      setAppointments((prev) => prev.filter((apt) => apt.id !== id));
      toast.success('Rendez-vous supprimé avec succès');
      return { success: true };
    } catch (err) {
      toast.error('Erreur lors de la suppression du rendez-vous');
      return { success: false, error: err.message };
    }
  };

  const getAppointmentsByStatus = (status) => {
    return appointments.filter((apt) => apt.status === status);
  };

  const getTodayAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter((apt) => apt.date === today);
  };

  const getUpcomingAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter((apt) => apt.date >= today && apt.status !== 'cancelled');
  };

  return {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentsByStatus,
    getTodayAppointments,
    getUpcomingAppointments,
  };
};