import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { inicializarApp } from './services/storage';

export default function HomeScreen({ navigation }) {
  
  useEffect(() => {
    // Carga los edificios iniciales en el celular al abrir la app
    inicializarApp();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🏫</Text>
        <Text style={styles.title}>UDB Guía Campus</Text>
        <Text style={styles.subtitle}>Tu orientación universitaria offline</Text>

        <View style={styles.menu}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#003366' }]} 
            onPress={() => navigation.navigate('Listado')}
          >
            <Text style={styles.buttonText}>📍 Explorar Edificios</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#f0ad4e' }]} 
            onPress={() => navigation.navigate('Cercanos')}
          >
            <Text style={styles.buttonText}>🛰️ Lugares Cercanos (GPS)</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Universidad Don Bosco 2024</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center' },
  logo: { fontSize: 80, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#003366' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 50 },
  menu: { width: '100%', gap: 15 },
  button: { 
    padding: 20, 
    borderRadius: 12, 
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  footer: { position: 'absolute', bottom: 20, color: '#aaa', fontSize: 12 }
});
