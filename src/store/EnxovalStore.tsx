import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Room = {
    id: string;
    name: string;
}

type Item = {
    id: string;
    roomId: string;
    name: string;
    bought: boolean;
}

type Store = {
    rooms: Room[];
    items: Item[];
    addRoom: (name: string) => void;
    addItem: (roomId: string, name: string) => void;
    toggleBought: (itemId: string) => void;
    removeItem: (itemId: string) => void;
    removeRoom: (roomId: string) => void;
}

const STORAGE_KEY = "enxoval";
const EnxovalContext = createContext<Store | null>(null);

function uid() {
    return `${Math.random().toString(16).slice(2)}-${Date.now().toString(16)}`;
}

function clean(s: string) {
    return (s ?? "").trim();
}

export function EnxovalProvider({ children }: { children: React.ReactNode }) {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [items, setItems] = useState<Item[]>([]);
    const [loaded, setLoaded] = useState(false);


    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    setRooms(Array.isArray(parsed.rooms) ? parsed.rooms : []);
                    setItems(Array.isArray(parsed.items) ? parsed.items : []);
                }
            } catch {
                setRooms([]);
                setItems([]);
            } finally {
                setLoaded(true)
            }
        })();
    }, []);

    useEffect(() => {
        if (!loaded) return;
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ rooms, items })).catch(() => { });
    }, [rooms, items, loaded]);

    const addRoom = (name: string) => {
        const n = clean(name);
        if (!n) return;

        const exists = rooms.some((r) => r.name.toLowerCase() == n.toLowerCase());
        if (exists) return;
        setRooms((prev) => [...prev, { id: uid(), name: n }]);

    };

    const addItem = (roomId: string, name: string) => {
        const n = clean(name);
        if (!n) return;

        setItems((prev) => [...prev, { id: uid(), roomId, name: n, bought: false }]);
    }

    const toggleBought = (itemId: string) => {
        setItems((prev) =>
            prev.map((i) => (i.id === itemId ? { ...i, bought: !i.bought } : i))
        );
    };

    const removeRoom = (roomId: string) => {
        setRooms((prev) => prev.filter((r) => r.id !== roomId))
    }

    const removeItem = (itemId: string) => {
        setItems((prev) => prev.filter((i) => i.id !== itemId));
    };

    const value = useMemo(
        () => ({ rooms, items, addRoom, addItem, toggleBought, removeItem, removeRoom }),
        [rooms, items]
    );

    return <EnxovalContext.Provider value={value}>{children}</EnxovalContext.Provider>

}

export function useEnxoval() {
    const ctx = useContext(EnxovalContext);
    if (!ctx) throw new Error("useEnxoval deve ser  usado dentro de <EnxovalProvider />");
    return ctx;
}