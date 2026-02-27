import { GlassCard } from '../components/GlassCard';

export function LocationView({ data }) {
  if (!data?.location) return null;

  const { location } = data;

  return (
    <div className="view-location">
      <GlassCard>
        <h2>Location Details</h2>
        <div className="location-details">
          <p><strong>City Name</strong> <span>{location.name}</span></p>
          <p><strong>Region</strong> <span>{location.region || 'N/A'}</span></p>
          <p><strong>Country</strong> <span>{location.country}</span></p>
          <p><strong>Coordinates</strong> <span>{location.lat}, {location.lon}</span></p>
          <p><strong>Timezone</strong> <span>{location.timezone_id}</span></p>
          <p><strong>Local Time</strong> <span>{location.localtime}</span></p>
          <p><strong>UTC Offset</strong> <span>{location.utc_offset}</span></p>
        </div>
      </GlassCard>
    </div>
  );
}
