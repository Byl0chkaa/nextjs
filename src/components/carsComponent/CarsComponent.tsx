import {getAllCars} from "@/src/services/api.service";
import './CarsComponent.css'


export const CarsComponent = async () => {
    const cars = await getAllCars();
    return (
        <div className="cars-container">
            {
                cars.map(car => <div key={car.id}>
                    <p>Brand: {car.brand}</p>
                    <p>Price: {car.price}</p>
                    <p>Year: {car.year}</p>
                </div>)
            }
        </div>
    );
};