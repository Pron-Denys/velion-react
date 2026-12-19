import { NavLink } from "react-router-dom";
import "./Header.css"

function Nav() {
    return (
        <nav className="nav-links">
            <NavLink to="/Home">Home</NavLink>
            <NavLink to="/TVShows">TVShows</NavLink>
            <NavLink to="/Movies">Movies</NavLink>
            <NavLink to="/Animation">Animation</NavLink>
            <NavLink to="/Anime">Anime</NavLink>
            <NavLink to="/New&Popular">New & Popular</NavLink>
            <NavLink to="/WatchAgain">WatchAgain</NavLink>
            <NavLink to="/Account">Account</NavLink>
        </nav>
    )
}

export default Nav;