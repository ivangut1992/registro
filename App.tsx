

import React, { useState, useEffect, useCallback } from 'react';
import { HomePage } from './components/HomePage';
import { CanvasView } from './components/CanvasView';
import useLocalStorage from './hooks/useLocalStorage';
import { Trip } from './types';
import { Modal } from './components/Modal';
import { initDB } from './utils/db';

// This form component manages its own state, preventing re-renders in the main App component during input.
const NewTripForm: React.FC<{
  onCreate: (name: string) => void;
  onCancel: () => void;
}> = ({ onCreate, onCancel }) => {
  const [name, setName] = useState('');

  const handleCreate = () => {
    if (name.trim()) {
      onCreate(name.trim());
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="tripName" className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
          Nombre del Viaje
        </label>
        <input
          type="text"
          id="tripName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleCreate(); }}
          className="block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-border-color-light dark:border-border-color-dark rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-text-primary-light dark:text-text-primary-dark"
          autoFocus
          placeholder="Ej: Mi Viaje a Japón"
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-semibold bg-gray-200 dark:bg-gray-600 text-text-primary-light dark:text-text-primary-dark rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
        >
          Cancelar
        </button>
        <button
          onClick={handleCreate}
          className="px-4 py-2 text-sm font-semibold bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Crear Viaje
        </button>
      </div>
    </div>
  );
};

function App() {
  const [trips, setTrips] = useLocalStorage<Trip[]>('travel-canvas-trips', []);
  const [activeTripId, setActiveTripId] = useState<string | null>(null);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  const [isNewTripModalOpen, setIsNewTripModalOpen] = useState(false);
  const [tripToDelete, setTripToDelete] = useState<string | null>(null);

  useEffect(() => {
    initDB().then(success => {
      if (success) {
        console.log('Database initialized successfully.');
      } else {
        console.error('Failed to initialize database. Image saving might not work.');
      }
    });
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then(registration => {
            console.log('Service Worker registered with scope:', registration.scope);
          })
          .catch(error => {
            console.error('Service Worker registration failed:', error);
          });
      });
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleNewTrip = () => {
    setIsNewTripModalOpen(true);
  };
  
  const closeNewTripModal = useCallback(() => {
    setIsNewTripModalOpen(false);
  }, []);

  const handleCreateTrip = (tripName: string) => {
    const newTrip: Trip = {
      id: crypto.randomUUID(),
      name: tripName,
      createdAt: new Date().toISOString(),
      blocks: [],
    };
    setTrips(prevTrips => [...prevTrips, newTrip]);
    setActiveTripId(newTrip.id);
    closeNewTripModal();
  };

  const handleSelectTrip = (id: string) => {
    setActiveTripId(id);
  };

  const handleDeleteTrip = (id: string) => {
    setTripToDelete(id);
  };
  
  const closeDeleteModal = useCallback(() => {
    setTripToDelete(null);
  }, []);
  
  const handleConfirmDelete = () => {
    if (tripToDelete) {
        setTrips(prevTrips => prevTrips.filter(trip => trip.id !== tripToDelete));
        closeDeleteModal();
    }
  };

  const handleSaveTrip = (updatedTrip: Trip) => {
    setTrips(prevTrips => prevTrips.map(t => (t.id === updatedTrip.id ? updatedTrip : t)));
    // The alert is removed to support silent auto-saving.
    // A more subtle notification could be added here in the future.
    console.log(`Trip "${updatedTrip.name}" saved at ${new Date().toLocaleTimeString()}`);
  };

  const handleBackToHome = () => {
    setActiveTripId(null);
  };

  const activeTrip = trips.find(trip => trip.id === activeTripId);

  return (
    <div>
      {activeTrip ? (
        <CanvasView 
          trip={activeTrip}
          onSave={handleSaveTrip}
          onBack={handleBackToHome}
          toggleTheme={toggleTheme}
          theme={theme}
        />
      ) : (
        <HomePage 
          trips={trips}
          onNewTrip={handleNewTrip}
          onSelectTrip={handleSelectTrip}
          onDeleteTrip={handleDeleteTrip}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}
      
      <Modal
        isOpen={isNewTripModalOpen}
        onClose={closeNewTripModal}
        title="Crear Nuevo Viaje"
      >
        <NewTripForm onCreate={handleCreateTrip} onCancel={closeNewTripModal} />
      </Modal>

      <Modal
        isOpen={!!tripToDelete}
        onClose={closeDeleteModal}
        title="Confirmar Borrado"
      >
        <div className="space-y-4">
            <p className="text-text-primary-light dark:text-text-primary-dark">¿Estás seguro de que quieres borrar este viaje? Esta acción no se puede deshacer.</p>
            <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={closeDeleteModal}
              className="px-4 py-2 text-sm font-semibold bg-gray-200 dark:bg-gray-600 text-text-primary-light dark:text-text-primary-dark rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmDelete}
              className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
            >
              Borrar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default App;