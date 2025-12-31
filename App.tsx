import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import { cityCoordinates, labels, weatherCodeMap } from './utils/constants';

interface WeatherData {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
  daily: {
    sunrise: string[];
    sunset: string[];
  };
}

export default function App() {
  const [city, setCity] = useState<string>('Colombo');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const today = new Date().toISOString().split('T')[0];
      const { lat, lon } = cityCoordinates[city];
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=Asia%2FColombo&start_date=${today}&end_date=${today}`;
      const { data } = await axios.get<WeatherData>(url);
      setWeather(data);
    } catch (error) {
      console.error('Error fetching weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const getWeatherInfo = (code: number) => {
    return weatherCodeMap[code] || { icon: '🌡️', desc: 'Unknown' };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather App</Text>

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Select City:</Text>
        <Picker
          selectedValue={city}
          onValueChange={(itemValue) => setCity(itemValue)}
          style={styles.picker}
        >
          {Object.keys(cityCoordinates).map((cityName) => (
            <Picker.Item key={cityName} label={cityName} value={cityName} />
          ))}
        </Picker>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : weather ? (
        <View style={styles.weatherContainer}>
          <Text style={styles.cityName}>
            {labels.en.weatherIn} {city}
          </Text>

          <View style={styles.weatherInfo}>
            <Text style={styles.weatherIcon}>
              {getWeatherInfo(weather.current_weather.weathercode).icon}
            </Text>
            <Text style={styles.weatherDesc}>
              {getWeatherInfo(weather.current_weather.weathercode).desc}
            </Text>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{labels.en.temperature}:</Text>
              <Text style={styles.detailValue}>
                {weather.current_weather.temperature}°C
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{labels.en.wind}:</Text>
              <Text style={styles.detailValue}>
                {weather.current_weather.windspeed} km/h
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{labels.en.sunrise}:</Text>
              <Text style={styles.detailValue}>
                {new Date(weather.daily.sunrise[0]).toLocaleTimeString()}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{labels.en.sunset}:</Text>
              <Text style={styles.detailValue}>
                {new Date(weather.daily.sunset[0]).toLocaleTimeString()}
              </Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0b8469ff',
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  pickerContainer: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  picker: {
    height: 50,
    width: '100%',
  },
  weatherContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  weatherInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  weatherIcon: {
    fontSize: 60,
    marginBottom: 10,
  },
  weatherDesc: {
    fontSize: 18,
    color: '#666',
  },
  detailsContainer: {
    marginTop: 10,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});
