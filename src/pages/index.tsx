import React, { useEffect } from 'react';

import backgroundImg from 'assets/bgDentistry.jpg';
import GotoUp from 'components/GoToUp';
import Navbar from 'components/navbar';
import { Outlet } from 'react-router-dom';

import styles from './styles.module.scss';

// import { useMutation } from "@tanstack/react-query";
// import UnauthorizedPage from "components/error/UnauthorizedPage";
// import Loading from "components/loading";
// import { AUTH_JobId } from "constants/services";
// import { requestFn } from "services/functions";
// import { IToken } from "types";

const ENasim: React.FC = () => {
  // JUST IN DEVELOPMENT MODE

  const token =
    "vibsogggvppeorjupammifaarxvfnnwgvuoktxwhxbsrcsixyntndbogsewnkrlvmemookoxsewrtcamgfnybdjklaafivjb";
  localStorage.setItem("token", token);

  // const [isAuthorized, setIsAuthorized] = useState(null);
  // const {
  //   mutate,
  //   // isPending: isLoading,
  //   // isError,
  //   // error,
  // } = useMutation({
  //   mutationKey: ["postUserData", AUTH_JobId],
  //   mutationFn: (dataInfo: IToken) => requestFn(AUTH_JobId, dataInfo),
  //   onSuccess: (data) => {
  //     //@ts-expect-error explain
  //     localStorage.setItem("token", data.token);
  //     //@ts-expect-error explain
  //     if (data.error === false) {
  //       //@ts-expect-error explain
  //       setIsAuthorized(true);
  //       localStorage.setItem("userData", JSON.stringify(data.data));
  //     } else {
  //       //@ts-expect-error explain
  //       setIsAuthorized(false);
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

  useEffect(() => {
    localStorage.removeItem("headerData");
    localStorage.removeItem("userDataHeader");
  }, []);

  // if (isError) {
  //   return <ErrorPage message={error.message || "Server Error"} />;
  // }

  // if (isAuthorized === false) {
  //   return <UnauthorizedPage />;
  // } else if (isAuthorized === true) {
  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${backgroundImg})`,
        width: "100%",
        height: "100%",
        backgroundSize: "cover",
        backgroundPosition: "center",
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
        <div className="pt-8">
          <GotoUp />
        </div>
      </div>
    </div>
  );
  // } else {
  //   return <Loading />;
  // }
};

export default ENasim;
