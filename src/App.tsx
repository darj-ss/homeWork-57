import { useState } from "react";
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import Users from "./components/Users/Users.tsx";
import type { User } from "./interfaces.ts";
//import UserItem from "./components/Users/UserItem.tsx";

const App = ()=> {
    const [users, setUsers] = useState<User[]>([
        { id: 'Frodo', name: 'Frodo', email: 'frodoTheLord@gmail.com', isActive: true, role: 'admin' }
    ]);

    const addUser = (newUser: User) => {
        setUsers([...users, newUser]);
    };

  return (
    <>
      <header>
        <Toolbar />
      </header>
      <main className="container-fluid ">
        <div className="row mt-3">
          <div className="col-6">
            <UserForm onSubmit={ addUser }/>
          </div>
          <div className="col-6">
            <Users users={ users }/>
          </div>
        </div>


      </main>
    </>
  )
}

export default App
