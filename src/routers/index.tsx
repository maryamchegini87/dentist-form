import { FC } from "react";

import { BrowserRouter } from "react-router-dom";

import { Routes } from "./routes";

interface IRouterProps {}

const Router: FC<IRouterProps> = () => {
  return (
    <BrowserRouter basename="/asa-apps/dentistry">
      <Routes />
    </BrowserRouter>
  );
};

export default Router;
