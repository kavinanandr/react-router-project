import { Outlet } from "react-router";
import Header from "./src/components/Header/Header";
import Footer from "./src/components/Footer/Footer";

function Layout() {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
}

export default Layout;
