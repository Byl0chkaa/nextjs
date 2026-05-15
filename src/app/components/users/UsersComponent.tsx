import {getAllUsers} from "@/src/services/api.service";

export const UsersComponent = async () => {
const users = await getAllUsers();

    return (
        <div>
            {users.map((user) => (<div key={user.id}><p>{user.id} ----- {user.name}</p></div>
            ))}
        </div>
    );
};