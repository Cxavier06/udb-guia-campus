import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { getLugares } from './services/storage';
import { useIsFocused } from '@react-navigation/native';

export default function ListadoScreen({ navigation }) {
  const [lugares, setLugares] = useState([]);
  const isFocused = useIsFocused(); // Para recargar cuando vuelvas de agregar reseña

  useEffect(() => {
    if (isFocused) cargarDatos();
  }, [isFocused]);

  const cargarDatos = async () => {
    const data = await getLugares();
    setLugares(data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={lugares}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Detalle', { lugar: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.name}>{item.nombre}</Text>
              <Text style={styles.typeBadge}>{item.tipo}</Text>
            </View>
            <Text style={styles.desc} numberOfLines={2}>{item.desc}</Text>
            <Text style={styles.stats}>💬 {item.reseñas?.length || 0} reseñas</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#003366',
    elevation: 2
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  typeBadge: { backgroundColor: '#eef', padding: 4, borderRadius: 5, fontSize: 10, color: '#003366', fontWeight: 'bold' },
  desc: { color: '#666', marginVertical: 8 },
  stats: { fontSize: 12, color: '#999', fontWeight: '500' }
});
