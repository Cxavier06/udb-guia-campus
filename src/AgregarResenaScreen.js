import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
// IMPORTANTE: Verifica que la ruta tenga un solo punto ./
import { getLugares, updateLugares } from './services/storage'; 

export default function AgregarResenaScreen({ route, navigation }) {
  const { lugarId } = route.params;
  const [comentario, setComentario] = useState('');
  const [calificacion, setCalificacion] = useState(5);

  const guardarResena = async () => {
    if (comentario.trim() === '') {
      Alert.alert('Error', 'Por favor escribe un comentario.');
      return;
    }

    try {
      const todosLosLugares = await getLugares();
      
      // Buscamos el lugar por ID y le inyectamos la nueva reseña
      const dataActualizada = todosLosLugares.map(lugar => {
        if (lugar.id === lugarId) {
          const nuevaResena = {
            id: Date.now().toString(),
            texto: comentario,
            estrellas: calificacion,
            fecha: new Date().toLocaleDateString()
          };
          return {
            ...lugar,
            reseñas: [...(lugar.reseñas || []), nuevaResena]
          };
        }
        return lugar;
      });

      // USAMOS updateLugares para persistir toda la lista
      const success = await updateLugares(dataActualizada);
      
      if (success) {
        Alert.alert('¡Éxito!', 'Reseña guardada localmente.',);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo conectar con el almacenamiento.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tu opinión cuenta</Text>
      
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((num) => (
          <TouchableOpacity key={num} onPress={() => setCalificacion(num)}>
            <Text style={[styles.star, { color: num <= calificacion ? '#FFD700' : '#CCC' }]}>★</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="¿Qué tal te pareció este lugar?"
        multiline
        value={comentario}
        onChangeText={setComentario}
      />

      <TouchableOpacity style={styles.saveButton} onPress={guardarResena}>
        <Text style={styles.saveButtonText}>Publicar Reseña</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#003366', textAlign: 'center', marginBottom: 20 },
  starsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  star: { fontSize: 50, marginHorizontal: 5 },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 10, padding: 15, height: 120, textAlignVertical: 'top', marginBottom: 20 },
  saveButton: { backgroundColor: '#003366', padding: 18, borderRadius: 10, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
