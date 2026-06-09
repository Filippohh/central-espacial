import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMission } from '../src/context/MissionContext';

export default function Dashboard() {
  const { dados, alertas } = useMission();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>PAINEL DE MONITORAMENTO ESPACIAL</Text>
      
      {alertas.length > 0 && (
        <View style={styles.dangerBanner}>
          <Text style={styles.dangerBannerText}>⚠️ CENTRAL EM ESTADO DE ALERTA CRÍTICO ⚠️</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.cardLabel}>⚡ GERADOR DE ENERGIA</Text>
        <Text style={[styles.cardValue, dados.energia < 20 ? {color: '#FF3B30'} : {color: '#00FFCC'}]}>
          {dados.energia}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>📡 ANTENA DE COMUNICAÇÃO</Text>
        <Text style={[styles.cardValue, dados.comunicacao < 30 ? {color: '#FF3B30'} : {color: '#00FFCC'}]}>
          {dados.comunicacao}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>🌍 ESTABILIDADE ORBITAL</Text>
        <Text style={[styles.cardValue, dados.estabilidade < 50 ? {color: '#FF3B30'} : {color: '#00FFCC'}]}>
          {dados.estabilidade}%
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070B', padding: 20 },
  titulo: { color: '#FFF', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, letterSpacing: 2 },
  dangerBanner: { backgroundColor: '#FF3B30', padding: 10, borderRadius: 5, marginBottom: 20 },
  dangerBannerText: { color: '#FFF', fontWeight: 'bold', textAlign: 'center' },
  card: { backgroundColor: '#0B0F19', padding: 20, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#1E293B' },
  cardLabel: { color: '#8892B0', fontSize: 14, fontWeight: '600', marginBottom: 5 },
  cardValue: { fontSize: 32, fontWeight: 'bold' }
});