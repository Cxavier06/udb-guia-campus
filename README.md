# 🏫 UDB Guía Campus - Aplicación de Orientación Universitaria

Aplicación móvil desarrollada en **React Native con Expo** para estudiantes de nuevo ingreso de la **Universidad Don Bosco (Campus Soyapango)**. Este proyecto es la entrega para el Segundo Desafío Práctico.

## 📄 Descripción del Proyecto
La aplicación es una guía interactiva **100% offline** que permite a los usuarios localizar edificios, laboratorios y oficinas. Incluye un módulo de navegación que calcula distancias y tiempos estimados de llegada mediante GPS, además de un sistema social para compartir reseñas y fotografías de los lugares.

---

## 🛠️ Cumplimiento de Rúbrica


| Criterio | Implementación Técnica |
| :--- | :--- |
| **GPS y Ubicación** | Implementación de `expo-location` con cálculo de distancia real (Haversine). |
| **Gestión de Lugares** | 12 lugares estratégicos con descripción, tipo y coordenadas. |
| **Almacenamiento Local** | Persistencia total de datos mediante `@react-native-async-storage/async-storage`. |
| **Fotografía** | Captura desde cámara y selección de galería con `expo-image-picker`. |
| **Reseñas y Calificación**| Sistema de calificación por estrellas (1-5) y comentarios persistentes. |
| **Navegación** | Estructura basada en `React Navigation` con paso de parámetros. |
| **Diseño Flexbox** | Interfaz responsiva adaptada a orientaciones vertical y horizontal. |
| **Estructura de Código** | Código modularizado por servicios y pantallas para fácil mantenimiento. |

---

## 🚀 Instalación y Uso

Sigue estos pasos para probar la aplicación en tu entorno local:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   cd udb-guia-campus
2. Instalar dependencias:
bash
npm install
3.Iniciar Expo:
bash
npx expo start
