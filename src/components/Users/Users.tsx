import UserItem from "./UserItem.tsx";
import type { User } from "../../interfaces.ts";

interface Props {
    users: User[];
}
const Users = ({ users }: Props) => {
    return (
        <>
            <h4 className="mb-3">Users</h4>
            {users.map((user) => (
                <UserItem key={ user.id } user={ user }/>
            ))}
        </>
    );
};

export default Users;