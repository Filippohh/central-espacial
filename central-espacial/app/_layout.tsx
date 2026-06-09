import { Tabs } from 'expo-router';
import { MissionProvider } from '../src/context/MissionContext';

export default function RootLayout() {
  return (
    <MissionProvider>
      <Tabs screenOptions={{
        headerStyle: { backgroundColor: '#0B0F19' },
        headerTintColor: '#00FFCC',
        tabBarStyle: { backgroundColor: '#0B0F19' },
        tabBarActiveTintColor: '#00FFCC',
        tabBarInactiveTintColor: '#888',
      }}>
        <Tabs.Screen name="index" options={{ title: 'Painel Central' }} />
        <Tabs.Screen name="formulario" options={{ title: 'Atualizar Telemetria' }} />
        <Tabs.Screen name="alertas" options={{ title: 'Alertas Ativos' }} />
      </Tabs>
    </MissionProvider>
  );
}