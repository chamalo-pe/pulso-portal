import { useSyncExternalStore } from "react";
import { readSession, subscribeSession } from "../services/SessionServices";

export const useSession = () =>
    useSyncExternalStore(subscribeSession, readSession);