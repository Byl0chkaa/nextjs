'use client'

import React from 'react';
import {useForm} from "react-hook-form";
import {joiResolver} from "@hookform/resolvers/joi";
import {CarFormData, joiSchema} from "@/lib/joiSchema";
import {CreateAction} from "@/src/serverAction/CreateAction";

const CreatePage = () => {
    const {register, handleSubmit, formState: {errors}} = useForm<CarFormData>({resolver: joiResolver(joiSchema)});

    const createHandler = async (data: CarFormData)=>{
        await CreateAction(data);

    }

    return (
        <div>
            <form onSubmit={handleSubmit(createHandler)}>
                <input type="text" placeholder="brand" {...register('brand')}/>
                <input type="number" placeholder="price" {...register('price')}/>
                <input type="number" placeholder="year" {...register('year')}/>
                <div className="errors-container">
                    {errors.brand?.message}
                    <span></span>
                    {errors.price?.message}
                    <span></span>
                    {errors.year?.message}
                </div>
                <button type="submit">add car</button>
            </form>
        </div>
    );
};

export default CreatePage;