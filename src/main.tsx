import "index.scss";
import "reflect-metadata";

import React, { Suspense } from "react";

import Loading from "components/loading";
import ReactDOM from "react-dom/client";
import Router from "routers";
import ApiProvider from "services/providers";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Suspense fallback={<Loading />}>
      <ApiProvider>
        <Router />
      </ApiProvider>
    </Suspense>
  </React.StrictMode>
);
