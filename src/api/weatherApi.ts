import { API_KEY, API_BASE_URL, API_UNITS } from '../config';
import { WeatherData, ForecastData } from '../types';

export class WeatherAPI {
    private static baseUrl = API_BASE_URL;
    private static apiKey = API_KEY;
    private static units = API_UNITS;

    static async getCurrentWeather(city: string): Promise<WeatherData> {
        const url = `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=${this.units}&lang=pt_br`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
            }
            if (response.status === 401) {
                throw new Error('API Key inválida. Verifique sua configuração.');
            }
            throw new Error('Erro ao buscar dados do clima. Tente novamente.');
        }
        
        return await response.json();
    }

    static async getForecast(city: string): Promise<ForecastData> {
        const url = `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=${this.units}&lang=pt_br`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Erro ao buscar previsão do tempo.');
        }
        
        return await response.json();
    }
}

