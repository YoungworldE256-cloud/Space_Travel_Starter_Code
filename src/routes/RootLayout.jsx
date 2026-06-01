import { NavLink, Outlet } from "react-router-dom";

function RootLayout() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/spacecrafts">Spacecrafts</NavLink>
        <NavLink to="/spacecrafts/new">Build</NavLink>
        <NavLink to="/planets">Planets</NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;