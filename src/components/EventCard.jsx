
function EventCard({ event, isSelected, onSelect }) {
  const formatTime = (date) => {
    return new Date(date.replace(" ", "T")).toLocaleTimeString(
      "en-IN",
      {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }
    );
  };

  return (
    <div className="event-card">
      <div>
        <span className="category">{event.event_category}</span>
        <h3>{event.event_name}</h3>
        <p>
          {formatTime(event.start_time)} -{" "}
          {formatTime(event.end_time)}
        </p>
      </div>

      <button
        className="select-btn"
        disabled={isSelected}
        onClick={() => onSelect(event)}
      >
        {isSelected ? "Selected" : "Select"}
      </button>
    </div>
  );
}

export default EventCard;
