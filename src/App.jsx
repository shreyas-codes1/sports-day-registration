
import { useEffect, useState } from "react";
import EventList from "./components/EventList";
import SelectedEvents from "./components/SelectedEvents";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [search, setSearch] = useState("");



useEffect(() => {
  const mockEvents = [
    { id: 1, event_name: "Butterfly 100M", event_category: "Swimming", start_time: "2022-12-17 13:00:00", end_time: "2022-12-17 14:00:00" },
    { id: 2, event_name: "Backstroke 100M", event_category: "Swimming", start_time: "2022-12-17 13:30:00", end_time: "2022-12-17 14:30:00" },
    { id: 3, event_name: "Freestyle 400M", event_category: "Swimming", start_time: "2022-12-17 15:00:00", end_time: "2022-12-17 16:00:00" },
    { id: 4, event_name: "High Jump", event_category: "Athletics", start_time: "2022-12-17 13:00:00", end_time: "2022-12-17 14:00:00" },
    { id: 5, event_name: "Triple Jump", event_category: "Athletics", start_time: "2022-12-17 16:00:00", end_time: "2022-12-17 17:00:00" },
    { id: 6, event_name: "Long Jump", event_category: "Athletics", start_time: "2022-12-17 17:00:00", end_time: "2022-12-17 18:00:00" },
    { id: 7, event_name: "100M Sprint", event_category: "Athletics", start_time: "2022-12-17 17:00:00", end_time: "2022-12-17 18:00:00" },
    { id: 8, event_name: "Lightweight 60kg", event_category: "Boxing", start_time: "2022-12-17 18:00:00", end_time: "2022-12-17 19:00:00" },
    { id: 9, event_name: "Middleweight 75 kg", event_category: "Boxing", start_time: "2022-12-17 19:00:00", end_time: "2022-12-17 20:00:00" },
    { id: 10, event_name: "Heavyweight 91kg", event_category: "Boxing", start_time: "2022-12-17 20:00:00", end_time: "2022-12-17 22:00:00" }
  ];

  const loadEvents = async () => {
    try {
      const response = await fetch(
        "https://run.mocky.io/v3/2744c231-8991-4ae8-bc45-1f645437585a"
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      const eventData = Array.isArray(data) ? data : data.events;

      if (!Array.isArray(eventData)) {
        throw new Error("Invalid API response");
      }

      setEvents(eventData);
    } catch (error) {
      console.warn("Using fallback mock data:", error);
      setEvents(mockEvents);
    }
  };

  loadEvents();
}, []);


  const selectEvent = (event) => {
    if (selectedEvents.some((item) => item.id === event.id)) {
      return;
    }

    if (selectedEvents.length >= 3) {
      alert("You can select a maximum of 3 events!");
      return;
    }

    const hasConflict = selectedEvents.some((item) => {
      return (
        new Date(event.start_time) < new Date(item.end_time) &&
        new Date(event.end_time) > new Date(item.start_time)
      );
    });

    if (hasConflict) {
      alert("This event conflicts with an already selected event!");
      return;
    }

    setSelectedEvents((previous) => [...previous, event]);
  };

  const deselectEvent = (id) => {
    setSelectedEvents((previous) =>
      previous.filter((event) => event.id !== id)
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🏆 Sports Day Registration</h1>
        <p>Choose your favourite sports events and register!</p>
      </header>

      <div className="container">
        <EventList
          events={events}
          selectedEvents={selectedEvents}
          search={search}
          setSearch={setSearch}
          selectEvent={selectEvent}
        />

        <SelectedEvents
          selectedEvents={selectedEvents}
          deselectEvent={deselectEvent}
        />
      </div>
    </div>
  );
}

export default App;
