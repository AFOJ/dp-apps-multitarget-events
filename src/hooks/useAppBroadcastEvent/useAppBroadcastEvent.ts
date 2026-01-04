import { useEffect, useRef } from "react";

export type BroadcastEvent = { type: "LOGIN" } | { type: "LOGOUT" };

type BroadcastEventHandler = (event: BroadcastEvent) => void;
const APP_BROADCAST_CHANNEL = "dp-multitarget-events-app-channel";

export default function useAppBroadcastEvent(
  eventHandler: BroadcastEventHandler,
) {
  const handlerRef = useRef<BroadcastEventHandler>(eventHandler);

  useEffect(() => {
    handlerRef.current = eventHandler;
  }, [eventHandler]);

  useEffect(() => {
    const channel = new BroadcastChannel(APP_BROADCAST_CHANNEL);

    channel.onmessage = (messageEvent: MessageEvent<BroadcastEvent>) => {
      const event = messageEvent.data;
      handlerRef.current(event);
    };

    return () => {
      channel.close();
    };
  }, []);
}

export function broadcastAppEvent(event: BroadcastEvent) {
  const channel = new BroadcastChannel(APP_BROADCAST_CHANNEL);
  channel.postMessage(event);
  channel.close();
}
