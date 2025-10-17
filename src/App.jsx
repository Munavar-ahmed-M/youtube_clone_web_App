import Header from "./components/Header";
import SideBar from "./components/SideBar";
import Body from "./components/Body";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import { Outlet } from "react-router";

function App() {

  return (
    <Provider store={appStore}>
      <Header></Header>
      <div className="grid grid-flow-col">
        <SideBar></SideBar>
        <Outlet />
      </div>
    </Provider>
  );
}

export default App;
