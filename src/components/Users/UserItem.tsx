import type { User } from "../../interfaces.ts";

interface Props {
    user: User;
}
const UserItem = ({ user }: Props) => {
    return (
        <div className="card mb-2 shadow-sm">
            <div className="card-body text-body-secondary">
                <h4 className="card-title text-black">{ user.name }</h4>
                <p> <span className="text-primary fw-medium">Email:</span> { user.email }</p>
                <p> <span className="text-primary fw-medium">Is active:</span> { user.isActive ? 'Yes' : 'No' }</p>
                <p> <span className="text-primary fw-medium">Role:</span> { user.role }</p>
            </div>
        </div>
    );
};

export default UserItem;