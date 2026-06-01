import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import SpaceTravelApi from "../../services/SpaceTravelApi";
import Loading from "../../components/Loading/Loading";

function SpacecraftPage() {
  const { id } = useParams();

  const [spacecraft, setSpacecraft] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSpacecraft() {
      const response = await SpaceTravelApi.getSpacecraftById({ id });

      if (!response.isError) {
        setSpacecraft(response.data);
      }

      setIsLoading(false);
    }

    loadSpacecraft();
  }, [id]);

  if (isLoading) {
    return <Loading message="Loading spacecraft..." />;
  }

  if (!spacecraft) {
    return (
      <section>
        <h1>Spacecraft Not Found</h1>
        <Link to="/spacecrafts">Back to Spacecrafts</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/spacecrafts">← Back to Spacecrafts</Link>

      <h1>{spacecraft.name}</h1>

      {spacecraft.pictureUrl && (
        <img src={spacecraft.pictureUrl} alt={spacecraft.name} width="300" />
      )}

      <p>Capacity: {spacecraft.capacity}</p>
      <p>Current Planet ID: {spacecraft.currentLocation}</p>
      <p>{spacecraft.description}</p>
    </section>
  );
}

export default SpacecraftPage;