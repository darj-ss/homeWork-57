import Toolbar from "./components/Toolbar/Toolbar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import Users from "./components/Users/Users.tsx";
import UserItem from "./components/Users/UserItem.tsx";

const App = ()=> {

  return (
    <>
      <header>
        <Toolbar />
      </header>
      <main className="container-fluid ">
        <div className="row mt-3">
          <div className="col-6">
            <UserForm/>
          </div>
          <div className="col-6">
            <Users>

            </Users>
          </div>
        </div>


      </main>
    </>
  )
}

export default App
