import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
     <header>
        <h1>Reading Explorer and Planner</h1>
        <nav aria-label="Main navigation">
          <NavLink to="/books">Explore Books</NavLink>
          <NavLink to="/plan/new">Add Reading</NavLink>
          <NavLink to="/plan" end>My Reading Plan</NavLink>
        </nav>
     </header>
    
     <main>
     <Outlet />
     </main>
      
    </>             
  );
}