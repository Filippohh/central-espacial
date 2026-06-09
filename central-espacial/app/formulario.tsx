import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMission } from '../src/context/MissionContext';

export default function Formulario() {
  const { dados, atualizarDados } = useMission();
  const router = useRouter();

  const [energia, setEnergia] = useState(dados.energia.toString());
  const [comunicacao, setComunicacao] = useState(dados.comunicacao.toString());
  const [estabilidade, setEstabilidade] = useState(dados.estabilidade.toString());

  const handleSalvar = () => {
    // 1. Validação de campos obrigatórios
    if (!energia || !comunicacao || !estabilidade) {
      Alert.alert("Erro", "Todos os campos de telemetria são obrigatórios.");
      return;
    }

    const nEnergia = parseInt(energia);
    const nComunicacao = parseInt(comunicacao);
    const nEstabilidade = parseInt(estabilidade);

    // 2. Validação de formatos e limites
    if (isNaN(nEnergia) || isNaN(nComunicacao) || isNaN(nEstabilidade)) {
      Alert.alert("Erro", "Os valores precisam ser números inteiros válidos.");
      return;
    }

    if (nEnergia < 0 || nEnergia > 100 || nComunicacao < 0 || nComunicacao > 100 || nEstabilidade < 0 || nEstabilidade > 100) {
      Alert.alert("Erro", "Os parâmetros devem estar rigorosamente entre 0 e 100%.");
      return;
    }

    // Sucesso na validação
    atualizarDados({ energia: nEnergia, comunicacao: nComunicacao, estabilidade: nEstabilidade });
    Alert.alert("Sucesso", "Painel de telemetria atualizado e transmitido!");
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nível de Energia (0-100):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={energia} onChangeText={setEnergia} />

      <Text style={styles.label}>Sinal de Comunicação (0-100):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={comunicacao} onChangeText={setComunicacao} />

      <Text style={styles.label}>Estabilidade Orbital (0-100):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={estabilidade} onChangeText={setEstabilidade} />

      <TouchableOpacity style={styles.button} onPress={handleSalvar}>
        <Text style={styles.buttonText}>TRANSMITIR ATUALIZAÇÃO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070B', padding: 20, justifyContent: 'center' },
  label: { color: '#00FFCC', fontSize: 14, marginBottom: 8, fontWeight: 'bold' },
  input: { backgroundColor: '#0B0F19', color: '#FFF', padding: 15, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: '#1E293B', fontSize: 16 },
  button: { backgroundColor: '#00FFCC', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#05070B', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 }
});