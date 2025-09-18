import city from "../models/city";

export class CityController {
  // Controller methods go here
  static async addCity(req, res, next) {
          const cityName = req.body.name;
          const latitude = req.body.latitude;
          const longitude = req.body.longitude;
          try {
             //add logic to check if city already exists
            const existingCity = await city.find({ name: cityName });
            if (existingCity.length > 0) {
                return res.status(400).json({
                    message: "City already exists",
                    success: true
                });
            } 
            else
            {
              const newCity = new city({
                  name: cityName,
                  lat: latitude,
                  lan: longitude
                });
                const savedCity = await newCity.save();
                res.status(201).json({
                    message: "City added successfully",
                    success: true,
                });
            }
          }
          catch (err) {
              next(err);
          }
      }
}