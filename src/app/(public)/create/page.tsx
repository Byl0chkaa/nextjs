import React from 'react';
import {actionAdd} from "@/src/serverActions/ServerAction";

const CreatePage = () => {
    return (
        <div>
            <form action={actionAdd}></form>
        </div>
    );
};

export default CreatePage;