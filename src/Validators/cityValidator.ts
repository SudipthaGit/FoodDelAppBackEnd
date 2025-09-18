import { body, query } from "express-validator";
export class CityValidator {

    static addCity() {
        return [
            body('name', 'City name is required').isString(),
            body('latitude', 'Latitude is required').isNumeric(),
            body('longitude', 'Longitude is required').isNumeric()
        ];
    }
}