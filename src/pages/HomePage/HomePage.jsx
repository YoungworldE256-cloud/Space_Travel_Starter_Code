import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section>
      <h1>Space Travel</h1>

      <p>
        Command the evacuation of humanity from Earth. View spacecraft, build new
        vessels, decommission old ones, and dispatch spacecraft between planets.
      </p>

      <Link to="/spacecrafts">View Spacecrafts</Link>
      <Link to="/planets">View Planets</Link>
    </section>
  );
}

export default HomePage;