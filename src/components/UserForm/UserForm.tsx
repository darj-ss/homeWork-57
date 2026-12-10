import { useState } from "react";

import type { User, UserMutation } from "../../interfaces.ts";

interface Props {
    onSubmit: (user: User) => void;
}
const UserForm = ({ onSubmit }: Props) => {
    const [user, setUser] = useState<UserMutation>({
        name: "",
        email: "",
        isActive: "",
        role: "",
    });

    return (
        <form>
            <h4>Add new User</h4>
            <div className="form-group mb-4">
                <label htmlFor="name" className="mb-2">Name</label>
                <input type="text"
                       id="name"
                       name="name"
                       className="form-control" value={ user.name }/>
            </div>
            <div className="form-group mb-4">
                <label htmlFor="name" className="mb-2">Email</label>
                <input type="email"
                       id="email"
                       name="email"
                       className="form-control" />
            </div>
            <div className="form-group mb-4">
                <label htmlFor="status" className="mb-2">Status</label>
                <input type="checkbox"
                       name="status"
                       id="status"
                       className="check" />
            </div>
            <div className="form-group mb-4">
                <label htmlFor="role" className="mb-2">Role</label>
                <select id="role" name="role" className="form-select w-auto">
                    <option value="user">User</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <button type="submit"
                    className="btn btn-primary">
                Create user
            </button>
        </form>
    );
};

export default UserForm;