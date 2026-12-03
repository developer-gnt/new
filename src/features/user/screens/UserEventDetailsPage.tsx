import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EventDetailsView } from '@/features/admin/events/components/EventDetailsView';

export const UserEventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [registeredIds, setRegisteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('hrsjm_registered_events');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleRegister = (event: { id: string }) => {
    const eventId = event.id;
    setRegisteredIds((prev) => {
      const next = prev.includes(eventId) ? prev : [...prev, eventId];
      try {
        localStorage.setItem('hrsjm_registered_events', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <EventDetailsView
      eventId={id}
      onBack={() => navigate('/events')}
      isRegistered={Boolean(id && registeredIds.includes(id))}
      onRegister={handleRegister}
      onDonateClick={() => navigate('/donations')}
    />
  );
};

