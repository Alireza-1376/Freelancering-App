import { Link } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import DarkMood from "./DarkMood";
import Logout from "../features/authentication/Logout";

function HeaderMenu() {
  return (
    <ul className="flex items-center gap-x-4">
      <li>
        <Link to="dashboard">
          <FaRegUser className="w-5 h-5 text-primary-900" />
        </Link>
      </li>
      <li>
        <DarkMood />
      </li>
      <li>
        <Logout />
      </li>
    </ul>
  )
}

export default HeaderMenu