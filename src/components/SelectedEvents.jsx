
function SelectedEvents({ selectedEvents, deselectEvent }) {
  return (
    <aside className="selected-section">
      <h2>Selected Events</h2>

      <p className="count">
        {selectedEvents.length} / 3 Events Selected
      </p>

      {selectedEvents.length === 0 ? (
        <p className="empty">No events selected yet.</p>
      ) : (
        selectedEvents.map((event) => (
          <div className="selected-card" key={event.id}>
            <div>
              <h3>{event.event_name}</h3>
              <p>{event.event_category}</p>
              <small>
                {event.start_time.slice(11, 16)} -{" "}
                {event.end_time.slice(11, 16)}
              </small>
            </div>

            <button
              className="remove-btn"
              onClick={() => deselectEvent(event.id)}
            >
              Deselect
            </button>
          </div>
        ))
      )}
    </aside>
  );
}

export default SelectedEvents;
