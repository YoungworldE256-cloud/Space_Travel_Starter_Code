import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import SpaceTravelApi from "../../services/SpaceTravelApi";
import Loading from "../../components/Loading/Loading";
import SpacecraftCard from "../../components/SpacecraftCard/SpacecraftCard";

function SpacecraftsPage() {
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSpacecrafts() {
      const response = await SpaceTravelApi.getSpacecrafts();

      if (!response.isError) {
        setSpacecrafts(response.data);
      }

      setIsLoading(false);
    }

    loadSpacecrafts();
  }, []);

  async function handleDestroy(id) {
    await SpaceTravelApi.destroySpacecraftById({ id });

    setSpacecrafts(currSpacecrafts =>
      currSpacecrafts.filter(spacecraft => spacecraft.id !== id)
    );
  }

  if (isLoading) {
    return <Loading message="Loading spacecrafts..." />;
  }

  return (
    <section>
      <h1>Spacecrafts</h1>

      <Link to="/spacecrafts/new">Build New Spacecraft</Link>

      {spacecrafts.map(spacecraft => (
        <SpacecraftCard
          key={spacecraft.id}
          spacecraft={spacecraft}
          onDestroy={handleDestroy}
        />
      ))}
    </section>
  );
}

export default SpacecraftsPage;