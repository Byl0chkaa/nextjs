import {FC} from "react";
import IUser from "@/src/models/IUser";


interface UserComponentProps {
    user: IUser
}

export const UserComponent: FC<UserComponentProps> =  ({user}: UserComponentProps) => {
    return (
        <div>
            <p>User Name: {user.name} {user.username}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
        </div>
    );
};