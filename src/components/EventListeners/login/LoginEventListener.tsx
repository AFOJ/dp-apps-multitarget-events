import useAppBroadcastEvent from "@/hooks/useAppBroadcastEvent";
import { Outlet, useNavigate } from "react-router-dom";

export default function LoginEventListener() {
  const navigate = useNavigate();

  useAppBroadcastEvent((event) => {
    if (event.type === "LOGIN") {
      navigate("/");
    }
  });

  return (
    <>
      <Outlet />
    </>
  );
}
