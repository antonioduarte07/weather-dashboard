export const getWeatherIcon = (iconCode: string): string => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getTemperatureColor = (temp: number): string => {
    if (temp < 0) return '#4A90E2'; // Azul - muito frio
    if (temp < 10) return '#7B9ACC'; // Azul claro - frio
    if (temp < 20) return '#95B8D1'; // Azul esverdeado - fresco
    if (temp < 30) return '#F5D76E'; // Amarelo - agradável
    if (temp < 35) return '#FFA07A'; // Laranja - quente
    return '#FF6B6B'; // Vermelho - muito quente
};

export const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

export const getWindDirection = (deg: number): string => {
    const directions = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
};

export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

