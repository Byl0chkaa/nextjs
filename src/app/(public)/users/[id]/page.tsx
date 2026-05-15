import React, {FC} from 'react';
import {UserComponent} from "@/src/app/components/users/UserComponent";
import {getUserById} from "@/src/services/api.service";


type UserPageProps = {
    params: Promise<{ id: string; }>
}

const UserPage: FC<UserPageProps> = async ({params}) => {
    const userParams = await params;
    const user = await getUserById(Number(userParams.id));
    return (
        <div>
            <UserComponent user={user}/>
        </div>
    );
};

export default UserPage;