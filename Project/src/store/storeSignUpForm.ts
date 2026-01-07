import { create } from "zustand";
import type {UserData} from "../types/UserTypes"

type AppState = {
    users: Map<string, UserData>;
    loggedInUser: UserData | null;
    testModeHTML: boolean | null;
    setUsers: (users: Map<string, UserData>) => void;
    setLoggedInUser: (user: UserData | null) => void;
    setTestModeHTML: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
    users: new Map(),
    loggedInUser: null,
    testModeHTML: null,
    setUsers: (users) => set({ users }),
    setLoggedInUser: (user) => set({ loggedInUser: user }),
    setTestModeHTML: (value) => set({ testModeHTML: value }),
}));
