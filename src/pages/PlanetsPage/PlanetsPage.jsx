import { useEffect, useState } from "react";

import SpaceTravelApi from "../../services/SpaceTravelApi";
import Loading from "../../components/Loading/Loading";
import PlanetCard from "../../components/PlanetCard/PlanetCard";

function PlanetsPage() {
  const [planets, setPlanets] = useState([]);
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function loadData() {
    setIsLoading(true);

    const planetsResponse = await SpaceTravelApi.getPlanets();
    const spacecraftsResponse = await SpaceTravelApi.getSpacecrafts();

    if (!planetsResponse.isError) {
      setPlanets(planetsResponse.data);
    }

    if (!spacecraftsResponse.isError) {
      setSpacecrafts(spacecraftsResponse.data);
    }

    setIsLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSendSpacecraft(spacecraftId, targetPlanetId) {
    await SpaceTravelApi.sendSpacecraftToPlanet({
      spacecraftId,
      targetPlanetId: Number(targetPlanetId),
    });

    loadData();
  }

  if (isLoading) {
    return <Loading message="Loading planets..." />;
  }

  return (
    <section>
      <h1>Planets</h1>

      {planets.map(planet => (
        <PlanetCard
          key={planet.id}
          planet={planet}
          planets={planets}
          spacecrafts={spacecrafts}
          onSend={handleSendSpacecraft}
        />
      ))}
    </section>
  );
}

export default PlanetsPage;