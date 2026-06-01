import { Link } from "react-router-dom";

function SpacecraftCard({ spacecraft, onDestroy }) {
  return (
    <article>
      <h2>{spacecraft.name}</h2>

      {spacecraft.pictureUrl && (
        <img src={spacecraft.pictureUrl} alt={spacecraft.name} width="200" />
      )}

      <p>Capacity: {spacecraft.capacity}</p>
      <p>{spacecraft.description}</p>

      <Link to={`/spacecrafts/${spacecraft.id}`}>View Details</Link>

      <button onClick={() => onDestroy(spacecraft.id)}>
        Decommission
      </button>
    </article>
  );
}

export default SpacecraftCard;