import { Link } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { useEnxoval } from "../src/store/EnxovalStore";

export default function RoomsScreen() {
    const { rooms, addRoom, removeRoom, items } = useEnxoval();
    const [name, setName] = useState("");

    return (
        <View style={{ flex: 1, padding: 16, gap: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: "600" }}>Adicionar cômodo</Text>

            <View style={{ flexDirection: "row", gap: 8 }}>
                <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Ex: Cozinha"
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
                        addRoom(name);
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

            {rooms.length > 0 && (
                <Text style={{ fontSize: 18, fontWeight: "600", marginTop: 8 }}>
                    Clique em um dos cômodos para visualizar os itens
                </Text>
            )}

            <FlatList
                data={rooms}
                keyExtractor={(r) => r.id}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                renderItem={({ item: room }) => {
                    const total = items.filter((i) => i.roomId === room.id).length;
                    const bought = items.filter((i) => i.roomId === room.id && i.bought).length;

                    return (
                        <View
                            style={{
                                borderWidth: 1,
                                borderColor: "#ddd",
                                borderRadius: 12,
                                padding: 12,
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 10,
                            }}
                        >
                            <Link
                                href={{ pathname: "/room/[id]", params: { id: room.id } }}
                                asChild
                            >
                                <Pressable style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 16, fontWeight: "600" }}>{room.name}</Text>
                                    <Text style={{ color: "#555" }}>
                                        {bought}/{total} comprados
                                    </Text>
                                </Pressable>
                            </Link>

                            <Pressable
                                onPress={() => removeRoom(room.id)}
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
                    );
                }}
                ListEmptyComponent={
                    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                        <Text style={{ color: "#ccc", top: 50 }}>Adicione o primeiro cômodo</Text>
                    </View>
                }
            />
        </View>
    );
}
