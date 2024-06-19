import {
  DentalDashboardSVG,
  DentalSVG,
  OPGDashboardSVG,
  OpgSVG,
} from "assets/SVG";
import Card from "components/card";
import {
  DENTAL_SPECIALTY,
  OPG_DASHBOARD,
  OPG_UPLOADER,
  REPORTS_DASHBOARD,
} from "constants/routes";
import { Link } from "react-router-dom";

import styles from "./styles.module.scss";
import { text } from "./text";
import { useEffect } from "react";

const DentistryHome = () => {
  useEffect(() => {
    localStorage.removeItem("headerData");
    localStorage.removeItem("userDataHeader");
  }, []);

  return (
    <div className={styles.container}>
      <Link to={DENTAL_SPECIALTY}>
        <Card title={text.dentalSpecialty} headerIcon={DentalSVG} />
      </Link>

      <Link to={OPG_UPLOADER}>
        <Card title={text.opgUpload} headerIcon={OpgSVG} />
      </Link>

      <Link to={REPORTS_DASHBOARD}>
        <Card title={text.reportsDashboard} headerIcon={DentalDashboardSVG} />
      </Link>
      <Link to={OPG_DASHBOARD}>
        <Card title={text.opgDashboard} headerIcon={OPGDashboardSVG} />
      </Link>
    </div>
  );
};

export default DentistryHome;
