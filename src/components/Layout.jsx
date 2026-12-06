import { NavLink, Outlet, useLocation } from "react-router";
import { useEffect, useRef } from "react";
export default function Layout() {
    const { pathname } = useLocation();
    const mainRef = useRef(null);
    useEffect(() => {
        let pageTitle = "Page Not Found";
            if (pathname === "/books") {
                pageTitle = "Explore Books";
            } else if (pathname.startsWith("/books/")) {
                pageTitle = "Book Details";
            } else if (pathname === "/plan") {
                pageTitle = "My Reading Plan";
            } else if (pathname === "/plan/new") {
                pageTitle = "Add Reading";
            }
            document.title = `${pageTitle} | Reading Explorer and Planner`;
            if (mainRef.current) {
                mainRef.current.focus();
            }
        }, [pathname]);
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
    
        <main ref={mainRef} tabIndex={-1}>
     <Outlet />
     </main>
      
    </>             
  );
}