import { broadcastAppEvent } from "@/hooks/useAppBroadcastEvent";
import { ContextData } from "@/types";
import { useDeskproLatestAppContext } from "@deskpro/app-sdk";
import { Button, H1, Stack } from "@deskpro/deskpro-ui";

export default function LoginPage() {
  const { context } = useDeskproLatestAppContext<ContextData, unknown>();
  const isUserView = Boolean(context?.data?.user);
  const isOrganisationView = Boolean(context?.data?.organisation);

  const handleLogin = () => {
    broadcastAppEvent({ type: "LOGIN" });
  };

  return (
    <Stack gap={8} vertical padding={16}>
      <H1>
        Login (
        {isUserView
          ? "User View"
          : isOrganisationView
            ? "Organisation View"
            : "Ticket View"}
        )
      </H1>

      <Button text="Login" onClick={handleLogin} />
    </Stack>
  );
}
