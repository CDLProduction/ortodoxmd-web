import axios from 'axios';
import { BibleBookDTO, CalendarDay, Prayer, Sacrament, Monastery, ApologeticsItem } from '../types';

const coreApi = axios.create({ baseURL: '/core-api' });
const mediaApi = axios.create({ baseURL: '/media-api' });

// --- Bible ---
export const getFullBible = async (): Promise<BibleBookDTO[]> => {
    const response = await coreApi.get('/bible/all');
    return response.data;
};

// --- Calendar ---
export const getCalendarDay = async (date: string): Promise<CalendarDay> => {
    const response = await coreApi.get(`/calendar/${date}`);
    return response.data;
};

// --- Prayers ---
export const getPrayersByCategory = async (category: string): Promise<Prayer[]> => {
    const response = await coreApi.get(`/prayers?category=${category}`);
    return response.data;
};

// --- Sacraments (Randuiala) ---
export const getSacramentsByCategory = async (category: string): Promise<Sacrament[]> => {
    const response = await coreApi.get(`/sacraments/category/${category}`);
    return response.data;
}

// --- Monasteries (Harta) ---
export const getMonasteries = async (): Promise<Monastery[]> => {
    const response = await coreApi.get('/monasteries');
    return response.data;
}

// --- Apologetics ---
export const getApologeticsByCategory = async (category: string): Promise<ApologeticsItem[]> => {
    const response = await coreApi.get(`/apologetics/category/${category}`);
    return response.data;
}

// --- Media URLs ---
export const getIconUrl = (iconId: number): string => {
    return `/media-api/icons/${iconId}/stream`;
};

export const getAudiobookStreamUrl = (audiobookId: number): string => {
    return `/media-api/audiobooks/${audiobookId}/stream`;
};