import { broadcastAppEvent } from "@/hooks/useAppBroadcastEvent";
import { ContextData } from "@/types";
import { useDeskproLatestAppContext } from "@deskpro/app-sdk";
import { Button, H1, Stack } from "@deskpro/deskpro-ui";

export default function ViewPage() {
  const { context } = useDeskproLatestAppContext<ContextData, unknown>();
    const isUserView = Boolean(context?.data?.user);
    const isOrganisationView = Boolean(context?.data?.organisation);
  return (
    <Stack gap={8} vertical padding={16}>
      <H1>{isUserView ? "User" : isOrganisationView ? "Organisation" : "Ticket"} View</H1>

      <Button text="Logout" onClick={() => broadcastAppEvent({ type: "LOGOUT" })} />
    </Stack>
  );
}
