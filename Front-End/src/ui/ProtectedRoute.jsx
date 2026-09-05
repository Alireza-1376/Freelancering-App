import { useNavigate } from "react-router-dom";
import useAuthorize from "../hooks/useAuthorize";
import Loading from "./Loading";

function ProtectedRoute({ children }) {
    const navigete = useNavigate()
    const { user, isLoading, authentication, authorized, isVerify } = useAuthorize();
    if (isLoading) {
        return <div className="flex justify-center items-center w-screen h-screen bg-secondary-100">
            <Loading />
        </div>
    }
    if (!authentication && !isLoading) {
        navigete("/auth")
    }

    if (!isVerify && !isLoading) {
        navigete("/not-access", { replace: true })
    }

    if (authentication && !authorized) {
        navigete("/not-access", { replace: true })
    }

    if (authentication && authorized) {
        return children;
    }

}

export default ProtectedRoute;