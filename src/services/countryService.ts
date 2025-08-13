import axios from "axios";
import NodeCache from "node-cache";
import { Country } from "../types/countryTypes";

const API_URL = "https://restcountries.com/v3.1";
const FIELDS = "name,cca2,population,region,capital,flags,currencies,timezones";
const cache = new NodeCache({ stdTTL: 3600 });

function transformCountryData(data: any): Country {
  if (!data) {
    throw new Error("Invalid country data");
  }

  return {
    name: data.name?.common || "N/A",
    code: data.cca2 || "N/A",
    population: data.population || 0,
    region: data.region || "N/A",
    capital: data.capital?.[0] || "N/A",
    flag: data.flags?.png || "",
    currency: data.currencies ? Object.keys(data.currencies)[0] : "N/A",
    timezones: data.timezones || [],
  };
}

async function fetchFromAPI(endpoint: string): Promise<any> {
  const cacheKey = endpoint;
  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    return cachedData;
  }

  try {
    const response = await axios.get(`${API_URL}${endpoint}`);
    if (response.status !== 200) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    
    cache.set(cacheKey, response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error("Resource not found");
    }
    throw new Error(`Failed to fetch data: ${error.message}`);
  }
}

export async function getAllCountries(): Promise<Country[]> {
  try {
    const data = await fetchFromAPI(`/all?fields=${FIELDS}`);
    return Array.isArray(data) ? data.map(transformCountryData) : [];
  } catch (error) {
    throw new Error(`Failed to get all countries: ${error.message}`);
  }
}

export async function getCountryByCode(code: string): Promise<Country> {
  if (!code || typeof code !== "string") {
    throw new Error("Invalid country code");
  }

  try {
    const data = await fetchFromAPI(`/alpha/${code}?fields=${FIELDS}`);

   
    const countryData = Array.isArray(data) ? data[0] : data;

    if (!countryData) {
      throw new Error("Country not found");
    }

    return transformCountryData(countryData);
  } catch (error) {
    throw new Error(`Failed to get country by code: ${error.message}`);
  }
}

export async function getCountriesByRegion(region: string): Promise<Country[]> {
  if (!region || typeof region !== "string") {
    throw new Error("Invalid region");
  }

  try {
    const data = await fetchFromAPI(`/region/${region}?fields=${FIELDS}`);
    return Array.isArray(data) ? data.map(transformCountryData) : [];
  } catch (error) {
    throw new Error(`Failed to get countries by region: ${error.message}`);
  }
}

export async function searchCountries(query: {
  name?: string;
  capital?: string;
  region?: string;
  timezone?: string;
}): Promise<Country[]> {
  try {
    let endpoint = "";
    if (query.name) {
            endpoint = `/name/${encodeURIComponent(query.name)}?fields=${FIELDS}`;
            } else if (query.capital) {
            endpoint = `/capital/${encodeURIComponent(query.capital)}?fields=${FIELDS}`;
            } else if (query.region) {
            endpoint = `/region/${encodeURIComponent(query.region)}?fields=${FIELDS}`;
            }  else if (query.timezone) {
                const decodedTimezone = decodeURIComponent(query.timezone);
                   const allCountries = await fetchFromAPI(`/all?fields=${FIELDS}`);
                   const filtered = allCountries.filter((country: any) => country.timezones?.includes(decodedTimezone));
                        return filtered.map(transformCountryData);
            }else {
                        throw new Error("At least one search parameter is required");
                    }

    const data = await fetchFromAPI(endpoint);
    return Array.isArray(data) ? data.map(transformCountryData) : [];
  } catch (error) {
    throw new Error(`Search failed: ${error.message}`);
  }
}