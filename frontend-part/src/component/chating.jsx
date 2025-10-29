import { useContext, useRef, useState } from "react";
import { Context } from "../context/context";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { io } from "socket.io-client";
let Chating = () => {
  let navigate = useNavigate();
  let {
    name,
    setName,
    user,
    setuser,
    massage,
    setmassage,
    ussername,
    deta,
    setdeta,
  } = useContext(Context);
  let [type, settyping] = useState([]);
  let socket = useRef();
  useEffect(() => {
    if (!ussername) {
      navigate("/");
      return;
    }
  }, []);
  let timer = useRef();
  useEffect(() => {
    socket.current = io("https://group-chat-backend-g8h8.onrender.com");
    socket.current.emit("send-user", ussername ? ussername : "");
    socket.current.on("connect-ussername", (username) => {
      setuser(username + " join this group");
    });
    socket.current.on("recived-massage", (detamassage) => {
      if (detamassage) {
        setdeta((prev) => [...prev, detamassage]);
        // setdeta([...deta, detamassage]);
      }
    });
    socket.current.on("typing-show", (ussername) => {
      if (ussername) {
        settyping((prev) => {
          let find = prev.find((element) => {
            if (element === ussername) {
              return element;
            }
          });
          if (!find) {
            return [...prev, ussername];
          }
          return prev;
        });
      }
    });
    socket.current.on("remove", (ussername) => {
      settyping((prev) => {
        let remove = prev.filter((element) => {
          if (element !== ussername) {
            return remove;
          }
        });
        return remove;
      });
    });
    return () => {
      socket.current.disconnect();
    };
  }, []);

  let submit = (e) => {
    e.preventDefault();
    let date = new Date(Date.now());

    let msg = {
      id: Date.now(),
      name: ussername ? ussername : "",
      massage: massage,
      time: date.toLocaleTimeString(),
    };
    // setdeta([...deta, msg]);
    socket.current.emit("send-massage", msg);
    setmassage("");
  };
  useEffect(() => {
    if (massage) {
      socket.current.emit("typing", ussername);

      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => {
      socket.current.emit("remove-typing", ussername);
    }, 3000);
  }, [massage, ussername]);
  return (
    <>
      <div className="w-full flex flex-col gap-5 bg-[#e5ddd5]">
        <div className="w-full bg-[#fff] flex p-2  justify-between items-center h-15 md:justify-around">
          <div className="flex items-center gap-2">
            <div className="round">
              <p>{ussername ? ussername[0].toUpperCase() : ""}</p>
            </div>
            <div className="flex flex-col">
              <p className="pera">Real time group chat</p>
              {type.length ? <p>{type.join(",") + " is typing..."}</p> : ""}
            </div>
          </div>

          <p className="text-[3vw] md:text-[15px]">
            Signed in as {ussername ? ussername : ""}
          </p>
        </div>
        <div className="w-full bg-[#e5ddd5] p-2 h-[775px] md:h-[400px] flex flex-col gap-2">
          <div className="w-full flex justify-center items-center">
            {user ? <p className="bg-[#FFF] p-2 rounded-2xl">{user}</p> : ""}
          </div>
          <div className="chat w-full p-2 flex   md:p-10 items-center flex-col gap-3 overflow-y-scroll">
            {deta?.map((element) => {
              if (element.name === ussername) {
                return (
                  <div className="w-full   flex justify-end">
                    <div className="bg-[#DCF8C6] p-[7px] rounded-2xl">
                      <p className="text-[12px] font-bold">{element.name}</p>
                      <p className=" text-[14px]">{element.massage}</p>
                      <div className="flex justify-end">
                        <p className=" text-[8px]  ml-20">{element.time}</p>
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <div className="w-full flex  justify-start">
                  <div className="bg-[#FFF] p-[7px] rounded-2xl">
                    <p className="text-[12px] font-bold">{element.name}</p>
                    <p className=" text-[14px]">{element.massage}</p>
                    <div className="flex justify-end">
                      <p className=" text-[8px]  ml-20">{element.time}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-full p-2 bg-[#fff]">
          <form
            action=""
            className=" box w-full flex items-center gap-2 "
            onSubmit={submit}
          >
            <input
              type="text"
              name=""
              id=""
              className="input-box"
              placeholder="Type a masssage"
              value={massage}
              onChange={(e) => {
                setmassage(e.target.value);
              }}
            />
            <input
              type="submit"
              value="Send"
              className="w-[90px] h-[30px] bg-green-400 text-white border-0 rounded-2xl"
            />
          </form>
        </div>
      </div>
    </>
  );
};
export default Chating;
