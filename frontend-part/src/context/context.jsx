import { useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router";

export let Context = createContext(null);

export let ContextFuntion = ({ children }) => {
  let [name, setName] = useState("");
  let [bollen, setboolen] = useState(false);
  let [user, setuser] = useState("");
  let [massage, setmassage] = useState("");
  let [ussername, setussername] = useState("");
  let navigate = useNavigate();
  let [deta, setdeta] = useState([]);
  let submit = (name) => {
    // e.preventDefault();

    setussername(name);
    setName("");
    navigate("/chating");
  };
  return (
    <Context.Provider
      value={{
        name,
        setName,
        bollen,
        setboolen,
        user,
        setuser,
        massage,
        setmassage,
        ussername,
        setussername,
        submit,
        deta,
        setdeta,
      }}
    >
      {children}
    </Context.Provider>
  );
};
