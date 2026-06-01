function PlanetCard({ planet, planets, spacecrafts, onSend }) {
  const stationedSpacecrafts = spacecrafts.filter(
    spacecraft => spacecraft.currentLocation === planet.id
  );

  return (
    <article>
      <h2>{planet.name}</h2>

      {planet.pictureUrl && (
        <img src={planet.pictureUrl} alt={planet.name} width="200" />
      )}

      <p>Population: {planet.currentPopulation}</p>

      <h3>Stationed Spacecraft</h3>

      {stationedSpacecrafts.length === 0 ? (
        <p>No spacecraft stationed here.</p>
      ) : (
        stationedSpacecrafts.map(spacecraft => (
          <div key={spacecraft.id}>
            <h4>{spacecraft.name}</h4>
            <p>Capacity: {spacecraft.capacity}</p>

            <select
              defaultValue=""
              onChange={evt => onSend(spacecraft.id, evt.target.value)}
            >
              <option value="" disabled>
                Send to planet
              </option>

              {planets
                .filter(destination => destination.id !== planet.id)
                .map(destination => (
                  <option key={destination.id} value={destination.id}>
                    {destination.name}
                  </option>
                ))}
            </select>
          </div>
        ))
      )}
    </article>
  );
}

export default PlanetCard;