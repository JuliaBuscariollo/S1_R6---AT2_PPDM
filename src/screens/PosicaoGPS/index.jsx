import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";

export default function PosicaoGPSScreen() {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [erroMsg, setErroMsg] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const obterLocalizacao = useCallback(async () => {
    setCarregando(true);
    setErroMsg(null);

    try {
      const servicosAtivos = await Location.hasServicesEnabledAsync();
      if (!servicosAtivos) {
        setErroMsg("O GPS/localização do aparelho está desativado. Ative-o e tente novamente.");
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErroMsg("Permissão negada para acessar a localização.");
        return;
      }

      const atual = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation(atual);

      const resultado = await Location.reverseGeocodeAsync({
        latitude: atual.coords.latitude,
        longitude: atual.coords.longitude,
      });

      setAddress(resultado?.[0] ?? null);
    } catch (error) {
      console.error("Erro ao obter localização:", error);
      setErroMsg("Não foi possível obter a localização. Verifique o GPS e tente novamente.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    obterLocalizacao();
  }, [obterLocalizacao]);

  const endereco = address
    ? [
        address.street,
        address.streetNumber,
        address.district,
        address.city,
        address.region,
        address.postalCode,
        address.country,
      ].filter(Boolean).join(", ")
    : "Endereço não disponível.";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Localização atual</Text>

        {carregando ? (
          <View style={styles.card}>
            <ActivityIndicator size="large" color="#25883E" />
            <Text style={styles.status}>Obtendo localização...</Text>
          </View>
        ) : erroMsg ? (
          <View style={styles.card}>
            <Text style={styles.error}>{erroMsg}</Text>
            <TouchableOpacity style={styles.button} onPress={obterLocalizacao}>
              <Text style={styles.buttonText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.label}>Coordenadas</Text>
            <Text style={styles.value}>
              Latitude: {location.coords.latitude.toFixed(6)}
            </Text>
            <Text style={styles.value}>
              Longitude: {location.coords.longitude.toFixed(6)}
            </Text>

            <Text style={[styles.label, styles.addressLabel]}>Endereço</Text>
            <Text style={styles.value}>{endereco}</Text>

            <TouchableOpacity style={styles.button} onPress={obterLocalizacao}>
              <Text style={styles.buttonText}>Atualizar localização</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F6F7F8" },
  container: { flex: 1, padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#18211B",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E4E8E5",
  },
  status: { marginTop: 12, textAlign: "center", color: "#66706A", fontSize: 16 },
  error: { color: "#B12727", fontSize: 16, lineHeight: 24, textAlign: "center" },
  label: { color: "#25883E", fontSize: 13, fontWeight: "700", marginBottom: 6 },
  value: { color: "#1E293B", fontSize: 16, lineHeight: 25 },
  addressLabel: { marginTop: 22 },
  button: {
    marginTop: 22,
    backgroundColor: "#25883E",
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
});
