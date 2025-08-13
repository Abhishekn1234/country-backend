import express from "express";
import cors from "cors";
import countryRoutes from "./routes/countryRoutes";
import { errorHandler } from "../middlewares/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Country App</title>
      </head>
      <body style="font-family: Arial; text-align: center; margin-top: 50px;">
        <h1>Welcome to Country Info App</h1>
        <button 
          onclick="window.location.href='/api/countries'" 
          style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
          View Countries
        </button>
      </body>
    </html>
    `);
});


app.use("/api/countries", countryRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
