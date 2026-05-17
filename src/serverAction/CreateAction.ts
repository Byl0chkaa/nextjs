"use server";

import {CarSchema} from "@/lib/schema";

export async function CreateAction(formData: FormData): Promise<void> {

const data ={
    brand: formData.get('brand'),
    price: Number(formData.get('price')),
    year: Number(formData.get('year'))
};

const validatedCars = CarSchema.safeParse(data);


const response = await fetch("http://owu.linkpc.net/carsAPI/v1/cars", {
    method: "POST",
    body: JSON.stringify(validatedCars.data),
    headers: {
        "Content-Type": "application/json"
    }
});

if (!response.ok) {
    console.log('not valid car');
}
}
