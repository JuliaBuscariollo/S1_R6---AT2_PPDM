import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";

export default function FotoLocalScreen() {
  const cameraRef = useRef(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationPermission, setLocationPermission] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [photoUri, setPhotoUri] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [tirandoFoto, setTirandoFoto] = useState(false);
  const [erroMsg, setErroMsg] = useState(null);

  const prepararRecursos = useCallback(async () => {
    setCarregando(true);
    setErroMsg(null);

    try {
      const cameraResult = cameraPermission?.granted
        ? cameraPermission
        : await requestCameraPermission();

      if (!cameraResult.granted) {
        setErroMsg("Permissão da câmera negada. Autorize o acesso para tirar a foto.");
        return;
      }

      const servicosAtivos = await Location.hasServicesEnabledAsync();
      if (!servicosAtivos) {
        setErroMsg("A localização/GPS está desativada. Ative o serviço de localização e tente novamente.");
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status);

      if (status !== "granted") {
        setErroMsg("Permissão de localização negada. Autorize o acesso para exibir as coordenadas.");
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
      console.error("Erro ao preparar câmera/localização:", error);
      setErroMsg("Não foi possível acessar a câmera ou a localização.");
    } finally {
      setCarregando(false);
    }
  }, [cameraPermission, requestCameraPermission]);

  useEffect(() => {
    prepararRecursos();
  }, [prepararRecursos]);

  const tirarFoto = async () => {
    if (!cameraRef.current || !location || tirandoFoto) return;

    try {
      setTirandoFoto(true);
      const foto = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: false,
      });

      if (foto?.uri) {
        setPhotoUri(foto.uri);
      }
    } catch (error) {
      console.error("Erro ao tirar foto:", error);
      setErroMsg("Não foi possível tirar a foto.");
    } finally {
      setTirandoFoto(false);
    }
  };

  const refazerFoto = () => {
    setPhotoUri(null);
    setErroMsg(null);
  };

  const endereco = address
    ? [
        address.street,
        address.streetNumber,
        address.district,
        address.city,
        address.region,
        address.postalCode,
      ].filter(Boolean).join(", ")
    : null;

  const textoCoordenadas = location
    ? `${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}`
    : "Coordenadas indisponíveis";

  if (carregando || !cameraPermission) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#25883E" />
          <Text style={styles.status}>Solicitando permissões e obtendo localização...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (erroMsg && !photoUri) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Foto do local</Text>
          <View style={styles.card}>
            <Text style={styles.error}>{erroMsg}</Text>
            <TouchableOpacity style={styles.button} onPress={prepararRecursos}>
              <Text style={styles.buttonText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Foto do local</Text>
        <Text style={styles.subtitle}>
          A foto será exibida com as coordenadas do GPS sobrepostas.
        </Text>

        <View style={styles.preview}>
          {photoUri ? (
            <>
              <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" />
              <View style={styles.overlay}>
                <Text style={styles.overlayTitle}>LOCALIZAÇÃO</Text>
                <Text style={styles.overlayText}>{textoCoordenadas}</Text>
                {endereco ? <Text style={styles.overlayAddress}>{endereco}</Text> : null}
              </View>
            </>
          ) : (
            <CameraView
              ref={cameraRef}
              style={styles.camera}
              facing="back"
            />
          )}
        </View>

        {photoUri ? (
          <TouchableOpacity style={styles.button} onPress={refazerFoto}>
            <Text style={styles.buttonText}>Tirar outra foto</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, tirandoFoto && styles.buttonDisabled]}
            onPress={tirarFoto}
            disabled={tirandoFoto}
          >
            <Text style={styles.buttonText}>
              {tirandoFoto ? "Capturando..." : "Tirar foto"}
            </Text>
          </TouchableOpacity>
        )}

        <Text style={styles.permissionInfo}>
          Câmera: autorizada • Localização: {locationPermission === "granted" ? "autorizada" : "não autorizada"}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F6F7F8" },
  container: { flex: 1, padding: 16 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  status: {
    marginTop: 12,
    color: "#66706A",
    textAlign: "center",
    fontSize: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#18211B",
  },
  subtitle: {
    color: "#66706A",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 14,
  },
  preview: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 16,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#DDE2DE",
  },
  camera: { flex: 1 },
  photo: { width: "100%", height: "100%" },
  overlay: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: "rgba(0,0,0,0.68)",
    borderRadius: 12,
    padding: 12,
  },
  overlayTitle: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  overlayText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    marginTop: 3,
  },
  overlayAddress: {
    color: "#E5E7EB",
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  button: {
    marginTop: 14,
    backgroundColor: "#25883E",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 16 },
  permissionInfo: {
    color: "#66706A",
    textAlign: "center",
    fontSize: 11,
    marginTop: 9,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E4E8E5",
  },
  error: {
    color: "#B12727",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
});

