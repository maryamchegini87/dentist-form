import React from "react";

import backgroundImg from "assets/bgDentistry.jpg";
import Navbar from "components/navbar";
import { Outlet } from "react-router-dom";

import styles from "./styles.module.scss";

const ENasim: React.FC = () => {
  // JUST IN DEVELOPMENT MODE

  const token =
    "aphuvkorivqfhwejpudnxfhscibyefedbypucbkcxmrumgmfvljpvjxkulfrkkjdbtkxibiqmjrivotwyiykywlrfbxitgbo";
  localStorage.setItem("token", token);

  // JUST IN DEVELOPMENT MODE

  // const [isAuthorized, setIsAuthorized] = useState(false);
  // const {
  //   mutate,
  //   isPending: isLoading,
  //   // isError,
  //   // error,
  // } = useMutation({
  //   mutationKey: ["postUserData", AUTH_JobId],
  //   mutationFn: (dataInfo: IToken) => requestFunction(AUTH_JobId, dataInfo),
  //   onSuccess: (data) => {
  //     localStorage.setItem("token", data.token);
  //     if (data.error === false) {
  //       setIsAuthorized(true);
  //       localStorage.setItem("userData", JSON.stringify(data.data));
  //     }
  //   },
  // });

  // useEffect(() => {
  //   const handlePostMessage = (e: MessageEvent) => {
  //     const data = e.data;

  //     if (data.tip === "getToken") {
  //       const oToken = data.token;
  //       if (oToken) {
  //         localStorage.setItem("oToken", oToken);
  //         const data = { token: oToken };
  //         mutate(data);
  //       }
  //     }
  //   };

  //   window.parent.postMessage({ tip: "getToken" }, "https://asa.davisco.ir");
  //   window.addEventListener("message", handlePostMessage, false);

  //   return () => {
  //     window.removeEventListener("message", handlePostMessage);
  //     localStorage.removeItem("oToken");
  //     localStorage.removeItem("token");
  //     localStorage.removeItem("userData");
  //   };
  // }, []);

  // if (isLoading) {
  //   return <Loading />;
  // }

  // // if (isError) {
  // //   return <ErrorPage message={error.message || "Server Error"} />;
  // // }

  // if (!isAuthorized) {
  //   return <UnauthorizedPage />;
  // }

  // if (isAuthorized) {
  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${backgroundImg})`,
      }}
    >
      <Navbar />
      <div className={styles.content}>
        {/* <div className={styles.heading}>
          {userData.last_update_time && (
            <p className={styles.date}>{userData.last_update_time} </p>
          )}
        </div> */}
        <Outlet />
      </div>
    </div>
  );
  // }
};

export default ENasim;
