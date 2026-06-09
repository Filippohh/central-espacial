import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@central_espacial:dados_missao';

export interface MissionData {
  energia: number;
  comunicacao: number;
  estabilidade: number;
}

export const saveMissionData = async (data: MissionData) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Erro ao salvar dados", e);
  }
};

export const getMissionData = async (): Promise<MissionData | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Erro ao carregar dados", e);
    return null;
  }
};