import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import HomeEmployee from './HomeEmployee';
import TrackVan from './TrackVan';
import Credits from './Credits';
import CancelTrip from './CancelTrip';
import ReviewDriver from './ReviewDriver';
import Profile from './Profile';
import NotificationsPanel from '../../components/NotificationsPanel';

const initialNotifications = [
  {
    id: 1,
    type: "warning",
    title: "Advertência registrada",
    message: "Você possui 1 advertência por ausência sem cancelamento prévio.",
    createdAt: "2026-06-21T09:30:00",
    read: false,
    actionUrl: "/employee/profile"
  },
  {
    id: 2,
    type: "danger",
    title: "Rota cancelada hoje",
    message: "Sua rota RT-14 foi cancelada hoje. Aguarde orientação da empresa ou consulte alternativas.",
    createdAt: "2026-06-21T08:15:00",
    read: false,
    actionUrl: "/employee"
  },
  {
    id: 3,
    type: "warning",
    title: "Van atrasada",
    message: "A van está com atraso estimado de 8 minutos.",
    createdAt: "2026-06-21T07:45:00",
    read: false,
    actionUrl: "/employee/track"
  },
  {
    id: 4,
    type: "success",
    title: "Créditos recebidos",
    message: "Você recebeu R$ 350,00 em créditos de mobilidade.",
    createdAt: "2026-06-01T10:00:00",
    read: false,
    actionUrl: "/employee/credits"
  }
];

export default function EmployeeLayout() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="container" style={{ paddingBottom: '80px', position: 'relative' }}>
      <header style={{ 
        padding: '1rem', 
        backgroundColor: 'var(--primary)', 
        color: 'white', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomLeftRadius: 'var(--radius-lg)',
        borderBottomRightRadius: 'var(--radius-lg)',
        position: 'relative'
      }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>MoveCorp</h2>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.25rem'
          }}
        >
          <Bell size={22} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              backgroundColor: 'var(--danger)',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 'bold',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      {isOpen && (
        <>
          <div 
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 90,
              backgroundColor: 'transparent'
            }}
          />
          <NotificationsPanel 
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onClose={() => setIsOpen(false)}
          />
        </>
      )}

      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<HomeEmployee />} />
          <Route path="/track" element={<TrackVan />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cancel" element={<CancelTrip />} />
          <Route path="/review" element={<ReviewDriver />} />
          <Route path="*" element={<HomeEmployee />} />
        </Routes>
      </div>

      <BottomNav role="employee" />
    </div>
  );
}
