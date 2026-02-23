import { EnxovalProvider } from "@/src/store/EnxovalStore";
import { Stack } from "expo-router";


// esqueleto da navegação
// cada arquivo em app vira rota


export default function Layout() {
    const title = "Meu Enxoval - "
    return (
        <EnxovalProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: `${title} Cômodos`}} />
                <Stack.Screen name="room/[id]" options={{ title: "Itens" }} />
            </Stack>
        </EnxovalProvider>

    )
}