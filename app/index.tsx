import { Text, View, Image } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        padding: 16,
        backgroundColor: "#eb5757e5",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff" }}>Lwei CM</Text>
      <Image
        source={{ uri: "https://lweibrokers.com/attached_assets/Untitled%20design%20(5).png" }}
        style={{ width: 120, height: 120, marginTop: 16 }}
      />

      {/* criar interface com botoões que enviam notificação push quando são clicados */} 
      <
    </View>
  );
}
