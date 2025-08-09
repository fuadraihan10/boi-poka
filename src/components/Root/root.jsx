import Navbar from "../navBar/navBar.jsx";
import Footer from "../Footer/footer.jsx";
import { Outlet } from "react-router-dom";
export default function Root() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
}
