import { useEnxoval } from "@/src/store/EnxovalStore";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";

export default function RoomItemsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { rooms, items, addItem, toggleBought, removeItem } = useEnxoval();
    const [name, setName] = useState("");

    const room = useMemo(() => rooms.find((r) => r.id === id), [rooms, id]);
    const roomItems = useMemo(() => items.filter((i) => i.roomId === id), [items, id]);

    if (!room) {
        return (
            <View style={{ flex: 1, padding: 16 }}>
                <Text>Cômodo não encontrado</Text>
            </View>
        )
    }

    return (
        <View style={{ flex: 1, padding: 16, gap: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>{room.name}</Text>

            <View style={{ flexDirection: "row", gap: 8 }}>
                <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Ex: Jogo de lençol"
                    style={{
                        flex: 1,
                        borderWidth: 1,
                        borderColor: "#ccc",
                        padding: 12,
                        borderRadius: 8,
                    }}
                />
                <Pressable
                    onPress={() => {
                        addItem(room.id, name);
                        setName("");
                    }}
                    style={{
                        paddingHorizontal: 14,
                        justifyContent: "center",
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: "#ccc",
                    }}
                >
                    <Text>Adicionar</Text>
                </Pressable>
            </View>

            <FlatList
                data={roomItems}
                keyExtractor={(i) => i.id}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                renderItem={({ item }) => (

                    <View
                        style={{
                            borderWidth: 1,
                            borderColor: "#ddd",
                            borderRadius: 12,
                            padding: 12,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 12,
                        }}
                    >
                        <Pressable
                            onPress={() => toggleBought(item.id)}
                            style={{
                                width: 24,
                                height: 24,
                                borderWidth: 2,
                                borderColor: item.bought ? "#4CAF50" : "#999",
                                borderRadius: 6,
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: item.bought ? "#4CAF50" : "transparent",
                            }}
                        >
                            {item.bought && (
                                <Text style={{ color: "#fff", fontWeight: "bold" }}>✓</Text>
                            )}
                        </Pressable>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>

                        </View>


                        <Pressable
                            onPress={() => removeItem(item.id)}
                            style={{
                                paddingHorizontal: 10,
                                paddingVertical: 8,
                                borderWidth: 1,
                                borderColor: "#ddd",
                                borderRadius: 10,
                            }}
                        >
                            <Text>Excluir</Text>
                        </Pressable>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                        <Text style={{ color: "#555", top: 20 }}>Nenhum item cadastrado para esse cômodo.</Text>

                    </View>
                }
            />
        </View>
    );
}