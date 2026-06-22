import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Navigation, User, Car } from 'lucide-react';
import { employeeUser } from '../../data/mockData';

export default function HomeEmployee() {
  const navigate = useNavigate();

  return (
    <div className="page-transition" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingBottom: '1rem' }}>
      
      {/* A. Saudação e status da viagem */}
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>Olá, {employeeUser.name.split(' ')[0]}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
          <span style={{ 
            backgroundColor: 'var(--primary-light)', 
            color: 'var(--primary)', 
            padding: '0.2rem 0.6rem', 
            borderRadius: '1rem', 
            fontSize: '0.8rem', 
            fontWeight: 'bold' 
          }}>
            Viagem Confirmada
          </span>
          <span style={{ 
            backgroundColor: '#dcfce3', 
            color: 'var(--secondary)', 
            padding: '0.2rem 0.6rem', 
            borderRadius: '1rem', 
            fontSize: '0.8rem', 
            fontWeight: 'bold' 
          }}>
            Van a caminho
          </span>
        </div>
      </div>

      {/* C. Card principal "Minha viagem hoje" */}
      <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Minha viagem hoje</h3>
      
      <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
        {employeeUser.activeRoute.status === 'delayed' && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: 'var(--warning)', color: 'white', padding: '0.25rem', textAlign: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>
            ATRASO PREVISTO
          </div>
        )}
        
        <div style={{ padding: '1.25rem', paddingTop: employeeUser.activeRoute.status === 'delayed' ? '2.25rem' : '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Rota {employeeUser.activeRoute.id}</p>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{employeeUser.activeRoute.name}</h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Previsão</p>
              <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--primary)' }}>{employeeUser.activeRoute.estimatedArrival}</h2>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem', borderTop: '1px solid var(--border)', paddingTop: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <MapPin size={15} color="var(--secondary)" />
              <span style={{ color: 'var(--text-secondary)' }}>Ponto de embarque:</span>
              <strong>{employeeUser.activeRoute.boardingStop}</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <Clock size={15} color="var(--primary)" />
              <span style={{ color: 'var(--text-secondary)' }}>ETA da van:</span>
              <strong>{employeeUser.activeRoute.etaMinutes} min</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <User size={15} color="var(--primary)" />
              <span style={{ color: 'var(--text-secondary)' }}>Motorista:</span>
              <strong>{employeeUser.activeRoute.driver}</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <Car size={15} color="var(--primary)" />
              <span style={{ color: 'var(--text-secondary)' }}>Veículo:</span>
              <strong>{employeeUser.activeRoute.vehicle}</strong>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.95rem' }}
            onClick={() => navigate('/employee/track')}
          >
            <Navigation size={18} /> Acompanhar Van
          </button>
        </div>
      </div>

      {/* D. Card de cancelamento rápido */}
      <div className="card" style={{ borderLeft: '4px solid var(--danger)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'var(--danger)' }}>Não vai usar a van hoje?</h4>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Cancele sua viagem com antecedência para liberar sua vaga.
        </p>
        <button 
          className="btn btn-danger" 
          onClick={() => navigate('/employee/cancel')}
          style={{ 
            width: 'fit-content', 
            padding: '0.4rem 0.85rem', 
            fontSize: '0.85rem', 
            backgroundColor: 'var(--danger-light)', 
            color: 'var(--danger)', 
            border: '1px solid #fecaca',
            marginTop: '0.25rem'
          }}
        >
          Cancelar viagem
        </button>
      </div>

      {/* E. Resumo pequeno de créditos */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem' }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Saldo de Créditos</p>
          <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--secondary)' }}>
            R$ {employeeUser.credits.toFixed(2).replace('.', ',')}
          </h3>
        </div>
        <button 
          className="btn btn-outline" 
          onClick={() => navigate('/employee/credits')}
          style={{ width: 'auto', padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
        >
          Ver créditos
        </button>
      </div>

    </div>
  );
}
