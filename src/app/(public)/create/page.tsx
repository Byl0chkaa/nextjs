import React from 'react';
import {CreateAction} from "@/src/serverAction/CreateAction";

const CreatePage = () => {
    return (
        <div>
            <form action={CreateAction}>
                <input type="text" name="brand" placeholder="brand" />
                <input type="number" name="price" placeholder="price" />
                <input type="number" name="year" placeholder="year" />
                <button type="submit">add car</button>
            </form>
        </div>
    );
};

export default CreatePage;