import { useState } from "react";
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import Users from "./components/Users/Users.tsx";
import type { User } from "./interfaces.ts";

const App = ()=> {
    const [users, setUsers] = useState<User[]>([
        { id: 'Frodo', name: 'Frodo', email: 'frodoTheLord@gmail.com', isActive: true, role: 'admin' },
        { id: 'Legolas', name: 'Legolas', email: 'legolasGreenLeaf@gmail.com', isActive: false, role: 'user' },
        { id: 'Gendalf', name: 'Gendalf', email: 'gendalfWhite@gmail.com', isActive: true, role: 'editor' },
    ]);

    const addUser = (newUser: User) => {
        setUsers(prev => [...prev, newUser]);
    };

  return (
    <>
      <header>
        <Toolbar />
      </header>
      <main className="container-fluid ">
        <div className="row mt-3">
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <UserForm onSubmit={ addUser }/>
          </div>
          <div style={{maxHeight: 630}} className="col-12 col-md-6 overflow-auto">
            <Users users={ users }/>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
