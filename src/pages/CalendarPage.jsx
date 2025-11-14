import { useState, useCallback } from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/fr';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import AppointmentForm from '../components/AppointmentForm';
import { useAppointments } from '../hooks/useAppointments';
import { getEventClassName } from '../utils/helpers';
import { Plus } from 'lucide-react';
import Swal from 'sweetalert2';

// Configure moment to use French locale
moment.locale('fr');
const localizer = momentLocalizer(moment);

const messages = {
  allDay: 'Toute la journée',
  previous: 'Précédent',
  next: 'Suivant',
  today: "Aujourd'hui",
  month: 'Mois',
  week: 'Semaine',
  day: 'Jour',
  agenda: 'Agenda',
  date: 'Date',
  time: 'Heure',
  event: 'Événement',
  noEventsInRange: 'Aucun rendez-vous dans cette période',
  showMore: (total) => `+ ${total} de plus`,
};

const CalendarPage = () => {
  const {
    appointments,
    loading,
    createAppointment,
    updateAppointment,
    deleteAppointment,
  } = useAppointments();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Transform appointments to calendar events
  const events = appointments.map((apt) => ({
    ...apt,
    start: new Date(apt.start),
    end: new Date(apt.end),
  }));

  const handleSelectSlot = useCallback((slotInfo) => {
    const startDate = moment(slotInfo.start);
    const startTime = startDate.format('HH:mm');
    const dateString = startDate.format('YYYY-MM-DD');

    setSelectedSlot({ date: dateString, time: startTime });
    setSelectedAppointment(null);
    setIsModalOpen(true);
  }, []);

  const handleSelectEvent = useCallback((event) => {
    setSelectedAppointment(event);
    setSelectedSlot(null);
    showEventDetails(event);
  }, []);

  const showEventDetails = (event) => {
    Swal.fire({
      title: event.fullName,
      html: `
        <div class="text-left space-y-2">
          <p><strong>Service:</strong> ${event.service}</p>
          <p><strong>Date:</strong> ${moment(event.start).format('DD/MM/YYYY')}</p>
          <p><strong>Heure:</strong> ${event.time}</p>
          <p><strong>Téléphone:</strong> ${event.phone}</p>
          <p><strong>Email:</strong> ${event.email}</p>
          <p><strong>Status:</strong> ${
            event.status === 'confirmed'
              ? 'Confirmé'
              : event.status === 'pending'
              ? 'En attente'
              : 'Annulé'
          }</p>
          ${event.note ? `<p><strong>Note:</strong> ${event.note}</p>` : ''}
        </div>
      `,
      showCancelButton: true,
      showDenyButton: true,
      confirmButtonText: 'Modifier',
      denyButtonText: 'Supprimer',
      cancelButtonText: 'Fermer',
      confirmButtonColor: '#2563eb',
      denyButtonColor: '#ef4444',
    }).then((result) => {
      if (result.isConfirmed) {
        setSelectedAppointment(event);
        setIsModalOpen(true);
      } else if (result.isDenied) {
        handleDeleteAppointment(event.id);
      }
    });
  };

  const handleSubmit = async (formData) => {
    let result;

    if (selectedAppointment) {
      result = await updateAppointment(selectedAppointment.id, formData);
    } else {
      result = await createAppointment(formData);
    }

    if (result.success) {
      setIsModalOpen(false);
      setSelectedAppointment(null);
      setSelectedSlot(null);
    }
  };

  const handleDeleteAppointment = async (id) => {
    const result = await Swal.fire({
      title: 'Êtes-vous sûr?',
      text: 'Cette action est irréversible!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    });

    if (result.isConfirmed) {
      await deleteAppointment(id);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
    setSelectedSlot(null);
  };

  const eventStyleGetter = (event) => {
    const className = getEventClassName(event);
    return {
      className,
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Calendrier</h1>
              <p className="text-gray-600 mt-1">
                Gérez vos rendez-vous visuellement
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedAppointment(null);
                setSelectedSlot({ date: moment().format('YYYY-MM-DD'), time: '09:00' });
                setIsModalOpen(true);
              }}
              className="flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5 mr-2" />
              Nouveau rendez-vous
            </button>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <BigCalendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 700 }}
              messages={messages}
              onSelectSlot={handleSelectSlot}
              onSelectEvent={handleSelectEvent}
              selectable
              eventPropGetter={eventStyleGetter}
              views={['month', 'week', 'day', 'agenda']}
              defaultView="month"
              step={30}
              showMultiDayTimes
              defaultDate={new Date()}
            />
          </div>

          {/* Legend */}
          <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Légende</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 border-l-4 border-green-700 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Confirmé</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-500 border-l-4 border-yellow-700 rounded mr-2"></div>
                <span className="text-sm text-gray-700">En attente</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-500 border-l-4 border-red-700 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Annulé</span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Appointment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={
          selectedAppointment ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous'
        }
        size="lg"
      >
        <AppointmentForm
          appointment={
            selectedAppointment
              ? selectedAppointment
              : selectedSlot
              ? { date: selectedSlot.date, time: selectedSlot.time }
              : null
          }
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default CalendarPage;