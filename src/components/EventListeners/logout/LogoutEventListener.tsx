import useAppBroadcastEvent from "@/hooks/useAppBroadcastEvent";
import { Outlet, useNavigate } from "react-router-dom";

export default function LogoutEventListener() {
  const navigate = useNavigate();

  useAppBroadcastEvent((event) => {
    if (event.type === "LOGOUT") {
      navigate("/login");
    }
  });

  return (
    <>
      <Outlet />
    </>
  );
}
