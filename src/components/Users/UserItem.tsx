import type { User } from "../../interfaces.ts";

interface Props {
    user: User;
}
const UserItem = ({ user }: Props) => {
    return (
        <div className="card mb-2">
            <div className="card-body">
                <h4 className="card-title">{ user.name }</h4>
                <p> email: { user.email }</p>
                <p> status: { String(user.isActive) }</p>
                <p> role: { user.role }</p>
            </div>
        </div>
    );
};

export default UserItem;