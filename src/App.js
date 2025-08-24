import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Hacemos la petición a nuestro backend para obtener los eventos
    axios.get('http://localhost:5000/api/events')
      .then(response => {
        setEvents(response.data);
      })
      .catch(error => {
        console.error('Hubo un error al obtener los eventos:', error);
      });
  }, []); // El array vacío asegura que este efecto se ejecute solo una vez

  return (
    <div className="App">
      <header className="App-header">
        <h1>Próximos Eventos en el Hotel Benjamin</h1>
      </header>
      <div className="events-container">
        {events.map(event => (
          <div key={event.id} className="event-card">
            <h2>{event.name}</h2>
            <p className="event-date">{new Date(event.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p>{event.description}</p>
            <p className="event-price">Precio: ${event.price.toFixed(2)}</p>
            <button className="buy-button">Comprar Entrada</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;