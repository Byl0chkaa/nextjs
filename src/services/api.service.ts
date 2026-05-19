import ICar from "@/src/models/ICar";

export const getAllCars = async (): Promise<ICar[]> => {
    return await fetch("http://owu.linkpc.net/carsAPI/v1/cars")
        .then(res => res.json());
}

export const createCar = async (carData: Omit<ICar, 'id'>): Promise<Response> => {
    return await fetch("http://owu.linkpc.net/carsAPI/v1/cars", {
        method: "POST",
        body: JSON.stringify(carData),
        headers: {
            "Content-Type": "application/json"
        }
    });
}