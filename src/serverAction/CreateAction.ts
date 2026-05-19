"use server";

import {CarSchema} from "@/lib/schema";
import {createCar} from "@/src/services/api.service";

export async function CreateAction(formData: FormData): Promise<void> {

    const data = {
        brand: formData.get('brand'),
        price: Number(formData.get('price')),
        year: Number(formData.get('year'))
    };

    const validatedCars = CarSchema.safeParse(data);

    if (!validatedCars.success) {
        console.log('Validation errors:', validatedCars.error.flatten());
        return;
    }


    const response = await createCar(validatedCars.data);

    if (!response.ok) {
        console.log('not valid car');
    }
}