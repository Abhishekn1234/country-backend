import { Request, Response } from "express";
import {
  getAllCountries,
  getCountryByCode,
  getCountriesByRegion,
  searchCountries,
} from "../services/countryService";

export const getAllCountriesHandler = async (req: Request, res: Response) => {
  try {
    const countries = await getAllCountries();
    res.json(countries);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCountryHandler = async (req: Request, res: Response) => {
  try {
    const { code } = req.params;
    const country = await getCountryByCode(code);
    res.json(country);
  } catch (error: any) {
    if (error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
};

export const getCountriesByRegionHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const { region } = req.params;
    const countries = await getCountriesByRegion(region);
    res.json(countries);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const searchCountriesHandler = async (req: Request, res: Response) => {
  try {
    const countries = await searchCountries(req.query);
    res.json(countries);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
