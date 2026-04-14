import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { getLugares, updateLugares } from './services/storage';

export default function DetalleScreen({ route, navigation }) {
  // 1. Extraemos los parámetros de navegación
  const { lugar } = route.params;
  
  // 2. Estados para la lógica de la pantalla
  const [fotos, setFotos] = useState(lugar.fotos || []);
  const [distanciaFinal, setDistanciaFinal] = useState(null);
  const [tiempoEstimado, setTiempoEstimado] = useState(null);

  // 3. Efecto para calcular la "Ruta" al abrir la pantalla
  useEffect(() => {
    iniciarNavegacionSimulada();
  }, []);

  const iniciarNavegacionSimulada = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    let loc = await Location.getCurrentPositionAsync({});
    
    // Fórmula de Haversine integrada
    const d = calcularHaversine(
      loc.coords.latitude, loc.coords.longitude,
      lugar.coords.latitude, lugar.coords.longitude
    );

    setDistanciaFinal(d);
    setTiempoEstimado(Math.round((d / 5) * 60)); // Tiempo a 5km/h
  };

  const calcularHaversine = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Error', 'Se requieren permisos de cámara');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!result.canceled) {
      const nuevasFotos = [...fotos, result.assets[0].uri];
      setFotos(nuevasFotos);
      const todos = await getLugares();
      const actualizados = todos.map(l => l.id === lugar.id ? { ...l, fotos: nuevasFotos } : l);
      await updateLugares(actualizados);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* TARJETA TIPO WAZE (ESTILO NAVEGACIÓN) */}
      <View style={styles.wazeCard}>
        <View style={styles.wazeHeader}>
          <Text style={styles.wazeIcon}>🚶</Text>
          <View>
            <Text style={styles.wazeTitle}>Ruta hacia {lugar.nombre}</Text>
            <Text style={styles.wazeSubtitle}>Guía de orientación UDB</Text>
          </View>
        </View>

        <View style={styles.wazeStats}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TIEMPO</Text>
            <Text style={styles.statValue}>{tiempoEstimado !== null ? `${tiempoEstimado} min` : '--'}</Text>
          </View>
          <View style={[styles.statBox, { borderLeftWidth: 1, borderColor: 'rgba(255,255,255,0.2)' }]}>
            <Text style={styles.statLabel}>DISTANCIA</Text>
            <Text style={styles.statValue}>{distanciaFinal !== null ? `${distanciaFinal.toFixed(2)} km` : '--'}</Text>
          </View>
        </View>

        <Text style={styles.arrivalText}>
          Llegada aprox: {new Date(Date.now() + (tiempoEstimado || 0) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>

      <Text style={styles.sectionLabel}>Fotos del lugar</Text>
      <FlatList
        horizontal
        data={fotos}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <Image source={{ uri: item }} style={styles.scrollImage} />}
        ListEmptyComponent={<Text style={styles.emptyText}>Sin fotos registradas.</Text>}
        showsHorizontalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.blueButton} onPress={tomarFoto}>
        <Text style={styles.buttonText}>📸 Capturar Imagen</Text>
      </TouchableOpacity>

      <Text style={styles.sectionLabel}>Reseñas Recientes</Text>
      {lugar.reseñas && lugar.reseñas.length > 0 ? (
        lugar.reseñas.map((r, i) => (
          <View key={i} style={styles.resenaCard}>
            <Text style={styles.resenaEstrellas}>{'⭐'.repeat(r.estrellas)}</Text>
            <Text style={styles.resenaTexto}>{r.texto}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.emptyText}>No hay opiniones todavía.</Text>
      )}

      <TouchableOpacity 
        style={[styles.blueButton, { backgroundColor: '#f0ad4e', marginBottom: 50 }]}
        onPress={() => navigation.navigate('AgregarResena', { lugarId: lugar.id })}
      >
        <Text style={styles.buttonText}>✍️ Dejar una Reseña</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 15 },
  wazeCard: { backgroundColor: '#003366', borderRadius: 15, padding: 20, marginBottom: 20 },
  wazeHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  wazeIcon: { fontSize: 35, marginRight: 15 },
  wazeTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  wazeSubtitle: { color: '#abc', fontSize: 13 },
  wazeStats: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 10 },
  statBox: { flex: 1, alignItems: 'center' },
  statLabel: { color: '#abc', fontSize: 10, fontWeight: 'bold' },
  statValue: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  arrivalText: { color: '#fff', textAlign: 'center', marginTop: 10, fontSize: 12, opacity: 0.7 },
  sectionLabel: { fontSize: 18, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  scrollImage: { width: 280, height: 160, borderRadius: 12, marginRight: 15 },
  blueButton: { backgroundColor: '#003366', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  resenaCard: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  resenaEstrellas: { marginBottom: 5 },
  resenaTexto: { color: '#555' },
  emptyText: { color: '#999', fontStyle: 'italic', marginBottom: 10 }
});
