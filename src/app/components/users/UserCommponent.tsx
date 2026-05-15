import {getUserById} from "@/src/services/api.service";
import IUser from "@/src/models/IUser";

type UserProps = {
    user:IUser
}

export const UserCommponent = async ({user}) => {
    const user = await getUserById();
    return (
        <div>

        </div>
    );
};