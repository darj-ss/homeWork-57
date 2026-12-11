import {type ChangeEvent, type SubmitEvent, useState} from "react";

import type { User, UserMutation } from "../../interfaces.ts";

interface Props {
    onSubmit: (user: User) => void;
}

const INITIAL_USER = {
    name: "",
    email: "",
    isActive: false,
    role: "",
};

const UserForm = ({ onSubmit }: Props) => {
    const [user, setUser] = useState<UserMutation>(INITIAL_USER);

    const changeUser = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setUser(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const changeStatus = (e: ChangeEvent<HTMLInputElement>) => {
        setUser(prev => ({
            ...prev,
            [e.target.name]: e.target.checked,
        }))
    };

    const onFormSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(!user.name.trim() || !user.email.trim() || !user.role) {
            alert("Please fill all required fields");
            return;
        }

        const newUser: User = {
            ...user,
            id: crypto.randomUUID(),
        };

        onSubmit(newUser);
        setUser(INITIAL_USER);
    };

    return (
        <form onSubmit={ onFormSubmit }>
            <h4>Add new User</h4>

            <div className="form-group mb-4">
                <label htmlFor="name" className="mb-2 text-primary-emphasis">Name</label>
                <input type="text"
                       id="name"
                       name="name"
                       className="form-control"
                       value={ user.name }
                       onChange={ changeUser }
                       required/>
            </div>

            <div className="form-group mb-4">
                <label htmlFor="email" className="mb-2 text-primary-emphasis">Email</label>
                <input type="email"
                       id="email"
                       name="email"
                       className="form-control"
                       value={ user.email }
                       onChange={ changeUser }
                       required/>
            </div>

            <div className="form-check mb-4">
                <label htmlFor="isActive" className="form-check-label mb-1 text-primary-emphasis">Is active</label>
                <input type="checkbox"
                       name="isActive"
                       id="isActive"
                       className="form-check-input"
                       checked={ user.isActive }
                       onChange={ changeStatus }/>
            </div>

            <div className="form-group mb-4">
                <label htmlFor="role" className="mb-2 text-primary-emphasis">Role</label>
                <select id="role"
                        name="role"
                        className="form-select w-auto"
                        value={ user.role }
                        onChange={ changeUser }
                        required>
                    <option value="" disabled>Choose user's role:</option>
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