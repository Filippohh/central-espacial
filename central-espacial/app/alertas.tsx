import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useMission } from '../src/context/MissionContext';

export default function Alertas() {
  const { alertas } = useMission();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>HISTÓRICO DE ALERTAS ATIVOS</Text>
      
      {alertas.length === 0 ? (
        <Text style={styles.safeText}>✓ Todos os sistemas operando dentro dos limites seguros.</Text>
      ) : (
        <FlatList
          data={alertas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.alertCard}>
              <Text style={styles.alertTime}>[{item.timestamp}]</Text>
              <Text style={styles.alertMsg}>{item.mensagem}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070B', padding: 20 },
  titulo: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  safeText: { color: '#00FFCC', textAlign: 'center', marginTop: 40, fontSize: 16 },
  alertCard: { backgroundColor: '#1A0B0F', borderColor: '#FF3B30', borderWidth: 1, padding: 15, borderRadius: 8, marginBottom: 12 },
  alertTime: { color: '#FF453A', fontSize: 12, fontWeight: 'bold', marginBottom: 4 },
  alertMsg: { color: '#FFF', fontSize: 14 }
});