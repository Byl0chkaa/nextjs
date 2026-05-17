"use server";

import {CarData} from "@/lib/schema";

export async function CreateAction(formData: CarData): Promise<void> {

const data ={
    brand: formData.brand,
    price: formData.price,
    year: formData.year,
}
const response = await fetch("http://owu.linkpc.net/carsAPI/v1/cars", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
        "Content-Type": "application/json"
    }
});

if (!response.ok) {
    throw new Error("Failed to create car");
}
}
