"use server";

import {createCar} from "@/src/services/api.service";
import {CarFormData, joiSchema} from "@/lib/joiSchema";

export async function CreateAction(formData: CarFormData): Promise<void> {

    const { error, value } = joiSchema.validate(formData);

    if (error) {
        console.log('Validation errors on server:', error.details);
        return;
    }

    const response = await createCar(value);



    if (!response.ok) {
        console.log('not valid car');
    }
}