import React from 'react';
import {CreateAction} from "@/src/serverAction/CreateAction";

const CreatePage = () => {
    return (
        <div>
            <form action={CreateAction}></form>
        </div>
    );
};

export default CreatePage;