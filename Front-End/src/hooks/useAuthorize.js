import { useLocation } from "react-router-dom";
import useUser from "../features/authentication/useUser";

export default function useAuthorize() {
    const { user, isLoading } = useUser();
    const location = useLocation();

    let authentication = false;
    if (user) {
        authentication = true
    }

    let isVerify = false;
    if (user && user.status == 2) {
        isVerify = true;
    }

    let authorized = false;
    if (location.pathname.includes("freelancer")) {
        if (user && user.role == "FREELANCER") {
            authorized = true
        }
    }
    if (location.pathname.includes("owner")) {
        if (user && user.role == "OWNER") {
            authorized = true
        }
    }
    if (location.pathname.includes("admin")) {
        if (user && user.role == "ADMIN") {
            authorized = true
        }
    }


    return { user, isLoading, authentication, authorized, isVerify }
}