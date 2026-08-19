import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Muestra el contenido principal de la aplicación. */}
      <Text style={styles.title}>Mi aplicación Expo</Text>
      <Text style={styles.message}>La aplicación está funcionando.</Text>
      {/* Muestra la barra de estado con texto oscuro. */}
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Usa un fondo claro para que combine con la barra de estado.
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },
  message: {
    marginTop: 12,
    fontSize: 18,
    color: '#555',
  },
});
