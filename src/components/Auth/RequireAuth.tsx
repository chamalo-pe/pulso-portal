import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSession } from "../../hooks/useSession";

type Props = {
    allowedRoles?: readonly number[];
};

export const RequireAuth = ({ allowedRoles }: Props) => {
    const session = useSession();
    const location = useLocation();

    if (!session?.token.token || !session.token.refreshToken) {
        return (
            <Navigate
                to="/"
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    if (
        allowedRoles &&
        !allowedRoles.includes(session.user.role)
    ) {
        return <Navigate to="/403" replace />;
    }

    return <Outlet />;
};