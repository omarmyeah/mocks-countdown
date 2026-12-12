import { NavLink } from "react-router";
import notFoundImage from "../assets/404.png"

export default function PageNotFound() {
  return (
    <div className="flex flex-1 justify-center items-center gap-12">
      <div className=" text-center">
        <h1 className="text-8xl mb-10">404</h1>
        <h1 className="text-5xl mb-3">Page not found.</h1>
        <NavLink to="/" end>
          <button
            name="Go home"
            className="w-3/4 text-xl"
          />
        </NavLink>
      </div>
      <div className="">
        <img src={notFoundImage} alt="" />
      </div>
    </div>
  );
}