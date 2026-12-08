
import EventCard from "./EventCard";

function EventList({
  events,
  selectedEvents,
  search,
  setSearch,
  selectEvent,
}) {
  const filteredEvents = events.filter((event) =>
    event.event_name.toLowerCase().includes(search.toLowerCase())
  );

  const groupedEvents = filteredEvents.reduce((groups, event) => {
    const category = event.event_category;

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(event);
    return groups;
  }, {});

  return (
    <section className="events-section">
      <div className="section-heading">
        <h2>All Events</h2>
        <span>{filteredEvents.length} Events</span>
      </div>

      <input
        type="text"
        placeholder="🔍 Search events by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {Object.keys(groupedEvents).length === 0 && (
        <p>No events found.</p>
      )}

      {Object.entries(groupedEvents).map(([category, categoryEvents]) => (
        <div key={category} className="category-group">
          <h3 className="category-title">{category}</h3>

          {categoryEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isSelected={selectedEvents.some(
                (item) => item.id === event.id
              )}
              onSelect={selectEvent}
            />
          ))}
        </div>
      ))}
    </section>
  );
}

export default EventList;
