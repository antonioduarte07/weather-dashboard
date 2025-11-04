import { WeatherAPI } from './api/weatherApi';
import { WeatherData, ForecastData } from './types';
import { getWeatherIcon, getTemperatureColor, formatDate, getWindDirection, capitalize } from './utils/weatherUtils';

class WeatherApp {
    private searchInput: HTMLInputElement;
    private searchButton: HTMLButtonElement;
    private weatherContainer: HTMLElement;
    private errorMessage: HTMLElement;
    private recentSearches: string[] = [];

    constructor() {
        this.searchInput = document.getElementById('search-input') as HTMLInputElement;
        this.searchButton = document.getElementById('search-btn') as HTMLButtonElement;
        this.weatherContainer = document.getElementById('weather-container') as HTMLElement;
        this.errorMessage = document.getElementById('error-message') as HTMLElement;
        
        this.loadRecentSearches();
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        this.searchButton.addEventListener('click', () => this.searchWeather());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    private async searchWeather(): Promise<void> {
        const city = this.searchInput.value.trim();
        
        if (!city) {
            this.showError('Por favor, digite o nome de uma cidade.');
            return;
        }

        this.hideError();
        this.showLoading();

        try {
            const weatherData = await WeatherAPI.getCurrentWeather(city);
            const forecastData = await WeatherAPI.getForecast(city);
            
            this.displayWeather(weatherData, forecastData);
            this.addToRecentSearches(city);
            this.searchInput.value = '';
        } catch (error) {
            this.showError(error instanceof Error ? error.message : 'Erro ao buscar dados do clima.');
        }
    }

    private displayWeather(weather: WeatherData, forecast: ForecastData): void {
        const tempColor = getTemperatureColor(weather.main.temp);
        const iconUrl = getWeatherIcon(weather.weather[0].icon);
        
        this.weatherContainer.innerHTML = `
            <div class="weather-card">
                <div class="weather-header">
                    <h2>${weather.name}</h2>
                    <p class="date">${new Date().toLocaleDateString('pt-BR', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}</p>
                </div>
                
                <div class="weather-main">
                    <div class="temperature-section" style="color: ${tempColor}">
                        <img src="${iconUrl}" alt="${weather.weather[0].description}" class="weather-icon">
                        <div class="temperature">
                            <span class="temp-value">${Math.round(weather.main.temp)}</span>
                            <span class="temp-unit">°C</span>
                        </div>
                        <p class="feels-like">Sensação: ${Math.round(weather.main.feels_like)}°C</p>
                    </div>
                    
                    <div class="weather-description">
                        <h3>${capitalize(weather.weather[0].description)}</h3>
                    </div>
                </div>
                
                <div class="weather-details">
                    <div class="detail-item">
                        <span class="detail-label">💧 Umidade</span>
                        <span class="detail-value">${weather.main.humidity}%</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">🌬️ Vento</span>
                        <span class="detail-value">${weather.wind.speed} km/h ${getWindDirection(weather.wind.deg)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">📊 Pressão</span>
                        <span class="detail-value">${weather.main.pressure} hPa</span>
                    </div>
                </div>
                
                <div class="forecast-section">
                    <h3>Previsão Próximas Horas</h3>
                    <div class="forecast-list">
                        ${forecast.list.slice(0, 5).map(item => `
                            <div class="forecast-item">
                                <p class="forecast-time">${new Date(item.dt_txt).toLocaleTimeString('pt-BR', { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                })}</p>
                                <img src="${getWeatherIcon(item.weather[0].icon)}" alt="${item.weather[0].description}">
                                <p class="forecast-temp">${Math.round(item.main.temp)}°C</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        this.weatherContainer.style.display = 'block';
    }

    private showLoading(): void {
        this.weatherContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Buscando informações do clima...</p>
            </div>
        `;
        this.weatherContainer.style.display = 'block';
    }

    private showError(message: string): void {
        this.errorMessage.textContent = message;
        this.errorMessage.style.display = 'block';
        this.weatherContainer.style.display = 'none';
    }

    private hideError(): void {
        this.errorMessage.style.display = 'none';
    }

    private addToRecentSearches(city: string): void {
        if (!this.recentSearches.includes(city)) {
            this.recentSearches.unshift(city);
            if (this.recentSearches.length > 5) {
                this.recentSearches.pop();
            }
            this.saveRecentSearches();
        }
    }

    private saveRecentSearches(): void {
        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
    }

    private loadRecentSearches(): void {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            this.recentSearches = JSON.parse(saved);
        }
    }
}

// Inicializar app quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

