import React, { createContext, useContext, useEffect, useState } from 'react';
import { getMissionData, MissionData, saveMissionData } from '../services/storage';

interface AlertMessage {
  id: string;
  mensagem: string;
  timestamp: string;
}

interface MissionContextType {
  dados: MissionData;
  alertas: AlertMessage[];
  atualizarDados: (novosDados: MissionData) => void;
}

const MissionContext = createContext<MissionContextType | undefined>(undefined);

const DADOS_INICIAIS: MissionData = { energia: 100, comunicacao: 100, estabilidade: 100 };

export const MissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dados, setDados] = useState<MissionData>(DADOS_INICIAIS);
  const [alertas, setAlertas] = useState<AlertMessage[]>([]);

  // Carregando dados iniciais do AsyncStorage
  useEffect(() => {
    getMissionData().then((dadosSalvos) => {
      if (dadosSalvos) setDados(dadosSalvos);
    });
  }, []);

  // Monitoramento automático de níveis críticos (Regra de Negócio)
  useEffect(() => {
    const novosAlertas: AlertMessage[] = [];
    const time = new Date().toLocaleTimeString();

    if (dados.energia < 20) {
      novosAlertas.push({ id: `en-${time}`, mensagem: `⚠️ ALERTA: Energia crítica em ${dados.energia}%!`, timestamp: time });
    }
    if (dados.comunicacao < 30) {
      novosAlertas.push({ id: `com-${time}`, mensagem: `⚠️ ALERTA: Sinal de comunicação instável (${dados.comunicacao}%)!`, timestamp: time });
    }
    if (dados.estabilidade < 50) {
      novosAlertas.push({ id: `est-${time}`, mensagem: `🚨 PERIGO: Instabilidade orbital severa (${dados.estabilidade}%)!`, timestamp: time });
    }

    setAlertas(novosAlertas);
  }, [dados]);

  const atualizarDados = async (novosDados: MissionData) => {
    setDados(novosDados);
    await saveMissionData(novosDados);
  };

  return (
    <MissionContext.Provider value={{ dados, alertas, atualizarDados }}>
      {children}
    </MissionContext.Provider>
  );
};

export const useMission = () => {
  const context = useContext(MissionContext);
  if (!context) throw new Error('useMission deve ser usado dentro de um MissionProvider');
  return context;
};