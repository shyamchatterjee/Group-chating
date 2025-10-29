import { useContext } from "react";
import { io } from "socket.io-client";
import { Context } from "../context/context";
import { useNavigate } from "react-router";
import { useEffect } from "react";

let Home = () => {
  let { name, setName, setboolen, submit, ussername } = useContext(Context);

  let navigate = useNavigate();

  useEffect(() => {
    if (ussername) {
      navigate("/chating");
    }
  }, []);
  return (
    <>
      <div className="container">
        <form
          action=""
          className="form"
          onSubmit={(e) => {
            e.preventDefault(), submit(name);
          }}
        >
          <div className="pera-container">
            <p style={{ fontSize: "22px" }}>Enter your name</p>
            <p>Enter your name to start chating.This will be to identify</p>
          </div>
          <input
            type="text"
            name="name"
            id="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
          <div className="button-container">
            <button type="submit" className="continue">
              Continue
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Home;
