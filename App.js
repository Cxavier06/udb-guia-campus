import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importaciones corregidas según tu estructura actual
import HomeScreen from './src/HomeScreen';
import ListadoScreen from './src/ListadoScreen';
import CercanosScreen from './src/CercanosScreen';
import DetalleScreen from './src/DetalleScreen';
import AgregarResenaScreen from './src/AgregarResenaScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#003366' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'UDB Guía Campus' }} />
        <Stack.Screen name="Listado" component={ListadoScreen} options={{ title: 'Explorar Campus' }} />
        <Stack.Screen name="Cercanos" component={CercanosScreen} options={{ title: 'Lugares Cercanos' }} />
        <Stack.Screen name="Detalle" component={DetalleScreen} options={{ title: 'Detalle del Lugar' }} />
        <Stack.Screen name="AgregarResena" component={AgregarResenaScreen} options={{ title: 'Nueva Reseña' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
