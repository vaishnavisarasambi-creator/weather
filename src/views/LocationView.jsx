import { GlassCard } from '../components/GlassCard';

export function LocationView({ data }) {
  if (!data?.location) return null;

  const { location } = data;

  return (
    <div className="view-location">
      <GlassCard>
        <h2>Location Details</h2>
        <div className="location-details">
          <p><strong>Name:</strong> {location.name}</p>
          <p><strong>Region:</strong> {location.region}</p>
          <p><strong>Country:</strong> {location.country}</p>
          <p><strong>Coordinates:</strong> {location.lat}, {location.lon}</p>
          <p><strong>Timezone:</strong> {location.timezone_id}</p>
          <p><strong>Local time:</strong> {location.localtime}</p>
        </div>
      </GlassCard>
    </div>
  );
}
