import { NavLink, Outlet } from "react-router-dom";
import ProfilesPage from "./ProfilesPage";

export default function HomePage() {
  return(
    <div>
      <h1>Home Page</h1>
      <NavLink to="/profiles">Go to profiles</NavLink>
      <Outlet />
    </div>
  );
}
