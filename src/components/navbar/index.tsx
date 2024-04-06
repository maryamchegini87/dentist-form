import { HomeIcon } from "assets/SVG";
import { HOME_ROUTE } from "constants/routes";
import { Link, useLocation } from "react-router-dom";

import styles from "./styles.module.scss";
import { text } from "./text";

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="pb-2">
      {location.pathname !== "/" && (
        <div className={styles.container}>
          <Link to={HOME_ROUTE}>
            <div className={styles.home}>
              <img src={HomeIcon} alt="HomePage" />
              <span className="md:inline xs:hidden">{text.home}</span>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
