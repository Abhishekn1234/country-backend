import express from "express";
import {
  getAllCountriesHandler,
  getCountryHandler,
  getCountriesByRegionHandler,
  searchCountriesHandler,
} from "../controllers/countryController";

const router = express.Router();

router.get("/", getAllCountriesHandler);
router.get("/code/:code", getCountryHandler); 
router.get("/region/:region", getCountriesByRegionHandler);
router.get("/search", searchCountriesHandler);


router.get("/:code", getCountryHandler);

export default router;

