import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RedesWifiScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Redes Wi-Fi</Text>
        <Text style={styles.text}>
          Esta tela permanece como conteúdo da aula anterior. O recurso principal
          desta atividade é a integração entre câmera e localização.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F6F7F8" },
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 24, fontWeight: "700", color: "#18211B", marginBottom: 12 },
  text: { fontSize: 16, lineHeight: 24, color: "#66706A", textAlign: "center" },
});
