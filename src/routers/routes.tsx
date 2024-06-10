import { lazy } from "react";

import {
  DENTAL_SPECIALTY,
  ERROR_ROUTE,
  HOME_ROUTE,
  OPG_DASHBOARD,
  OPG_UPLOADER,
  REPORTS_DASHBOARD,
} from "constants/routes";
import { useRoutes } from "react-router-dom";
import OpgDashboard from "pages/OpgDashboard";

// protected
const ENasim = lazy(() => import("pages"));

const DentalSpecialty = lazy(() => import("pages/DentalSpecialty"));
const DentistryHome = lazy(() => import("pages/Home"));
const OpgUploader = lazy(() => import("pages/OpgUploader"));
const ReportsDashboard = lazy(() => import("pages/ReportsDashboard"));

const ErrorPage = lazy(() => import("components/error/ErrorPage"));

export const Routes = () =>
  useRoutes([
    {
      path: HOME_ROUTE,
      element: <ENasim />,
      errorElement: <ErrorPage />,
      children: [
        {
          element: <DentistryHome />,
          index: true,
        },
        {
          path: DENTAL_SPECIALTY,
          element: <DentalSpecialty />,
        },
        {
          path: OPG_UPLOADER,
          element: <OpgUploader />,
        },
        {
          path: REPORTS_DASHBOARD,
          element: <ReportsDashboard />,
        },
        {
          path: OPG_DASHBOARD,
          element: <OpgDashboard />,
        },
      ],
    },

    {
      path: ERROR_ROUTE,
      element: <ErrorPage />,
    },
  ]);
