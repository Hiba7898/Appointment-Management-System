import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAppointments } from '../hooks/useAppointments';
import { calculateStatistics, formatDateTime, getStatusLabel, getStatusColor } from '../utils/helpers';
import {
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const Dashboard = () => {
  const { appointments, loading } = useAppointments();
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0,
    today: 0,
    upcoming: 0,
  });

  useEffect(() => {
    if (appointments.length > 0) {
      const statistics = calculateStatistics(appointments);
      setStats(statistics);
    }
  }, [appointments]);

  const todayAppointments = appointments
    .filter((apt) => apt.date === new Date().toISOString().split('T')[0])
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 5);

  const upcomingAppointments = appointments
    .filter(
      (apt) =>
        apt.date >= new Date().toISOString().split('T')[0] &&
        apt.status !== 'cancelled'
    )
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .slice(0, 5);

  const statCards = [
    {
      title: 'Total Rendez-vous',
      value: stats.total,
      icon: Calendar,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: "Aujourd'hui",
      value: stats.today,
      icon: Clock,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Confirmés',
      value: stats.confirmed,
      icon: CheckCircle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: 'En attente',
      value: stats.pending,
      icon: TrendingUp,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
    },
  ];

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
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Vue d'ensemble de vos rendez-vous
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${stat.textColor}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Today's Appointments */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Rendez-vous d'aujourd'hui
                  </h2>
                  <Link
                    to="/calendar"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                  >
                    Voir tout
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {todayAppointments.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    Aucun rendez-vous aujourd'hui
                  </p>
                ) : (
                  <div className="space-y-4">
                    {todayAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {apt.fullName}
                          </h3>
                          <p className="text-sm text-gray-600">{apt.time}</p>
                        </div>
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                            apt.status
                          )}`}
                        >
                          {getStatusLabel(apt.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Prochains rendez-vous
                  </h2>
                  <Link
                    to="/appointments"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                  >
                    Voir tout
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {upcomingAppointments.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    Aucun rendez-vous à venir
                  </p>
                ) : (
                  <div className="space-y-4">
                    {upcomingAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {apt.fullName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {formatDateTime(apt.start)}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                            apt.status
                          )}`}
                        >
                          {getStatusLabel(apt.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Actions rapides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/calendar"
                className="flex items-center justify-center px-6 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Calendar className="h-5 w-5 mr-2" />
                Nouveau rendez-vous
              </Link>
              <Link
                to="/appointments"
                className="flex items-center justify-center px-6 py-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Liste complète
              </Link>
              <Link
                to="/services"
                className="flex items-center justify-center px-6 py-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Gérer les services
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;