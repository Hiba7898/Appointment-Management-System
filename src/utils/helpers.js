import moment from 'moment';

export const formatDate = (date, format = 'DD/MM/YYYY') => {
  return moment(date).format(format);
};

export const formatTime = (time) => {
  return moment(time, 'HH:mm').format('HH:mm');
};

export const formatDateTime = (dateTime) => {
  return moment(dateTime).format('DD/MM/YYYY HH:mm');
};

export const getStatusColor = (status) => {
  const colors = {
    confirmed: 'bg-green-100 text-green-800 border-green-300',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    cancelled: 'bg-red-100 text-red-800 border-red-300',
  };
  return colors[status] || colors.pending;
};

export const getStatusLabel = (status) => {
  const labels = {
    confirmed: 'Confirmé',
    pending: 'En attente',
    cancelled: 'Annulé',
  };
  return labels[status] || status;
};

export const getEventClassName = (event) => {
  return `rbc-event-${event.status}`;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^(\+212|0)[5-7]\d{8}$/;
  return re.test(phone.replace(/\s/g, ''));
};

export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{4})(\d{2})(\d{2})(\d{2})$/);
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
  }
  return phone;
};

export const generateTimeSlots = (startHour = 8, endHour = 18, interval = 30) => {
  const slots = [];
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += interval) {
      const time = moment().hour(hour).minute(minute).format('HH:mm');
      slots.push(time);
    }
  }
  return slots;
};

export const isTimeSlotAvailable = (appointments, date, time, duration = 60) => {
  const newStart = moment(`${date} ${time}`);
  const newEnd = newStart.clone().add(duration, 'minutes');

  return !appointments.some((apt) => {
    if (apt.date !== date || apt.status === 'cancelled') return false;
    
    const aptStart = moment(apt.start);
    const aptEnd = moment(apt.end);
    
    return (
      (newStart.isSameOrAfter(aptStart) && newStart.isBefore(aptEnd)) ||
      (newEnd.isAfter(aptStart) && newEnd.isSameOrBefore(aptEnd)) ||
      (newStart.isSameOrBefore(aptStart) && newEnd.isSameOrAfter(aptEnd))
    );
  });
};

export const calculateStatistics = (appointments) => {
  const total = appointments.length;
  const confirmed = appointments.filter((a) => a.status === 'confirmed').length;
  const pending = appointments.filter((a) => a.status === 'pending').length;
  const cancelled = appointments.filter((a) => a.status === 'cancelled').length;
  
  const today = new Date().toISOString().split('T')[0];
  const todayCount = appointments.filter((a) => a.date === today).length;
  
  const upcomingCount = appointments.filter(
    (a) => a.date >= today && a.status !== 'cancelled'
  ).length;

  return {
    total,
    confirmed,
    pending,
    cancelled,
    today: todayCount,
    upcoming: upcomingCount,
  };
};

export const searchAppointments = (appointments, searchTerm) => {
  const term = searchTerm.toLowerCase();
  return appointments.filter(
    (apt) =>
      apt.fullName.toLowerCase().includes(term) ||
      apt.email.toLowerCase().includes(term) ||
      apt.phone.includes(term) ||
      apt.service.toLowerCase().includes(term)
  );
};

export const filterAppointments = (appointments, filters) => {
  let filtered = [...appointments];

  if (filters.status && filters.status !== 'all') {
    filtered = filtered.filter((apt) => apt.status === filters.status);
  }

  if (filters.service && filters.service !== 'all') {
    filtered = filtered.filter((apt) => apt.service === filters.service);
  }

  if (filters.date) {
    filtered = filtered.filter((apt) => apt.date === filters.date);
  }

  if (filters.startDate && filters.endDate) {
    filtered = filtered.filter(
      (apt) => apt.date >= filters.startDate && apt.date <= filters.endDate
    );
  }

  return filtered;
};

export const sortAppointments = (appointments, sortBy, order = 'asc') => {
  return [...appointments].sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === 'date') {
      comparison = new Date(a.start) - new Date(b.start);
    } else if (sortBy === 'name') {
      comparison = a.fullName.localeCompare(b.fullName);
    } else if (sortBy === 'status') {
      comparison = a.status.localeCompare(b.status);
    }
    
    return order === 'desc' ? -comparison : comparison;
  });
};

export const exportToCSV = (appointments) => {
  const headers = ['Date', 'Heure', 'Nom complet', 'Email', 'Téléphone', 'Service', 'Status', 'Note'];
  const rows = appointments.map((apt) => [
    apt.date,
    apt.time,
    apt.fullName,
    apt.email,
    apt.phone,
    apt.service,
    getStatusLabel(apt.status),
    apt.note || '',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `rendez-vous_${moment().format('YYYY-MM-DD')}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};