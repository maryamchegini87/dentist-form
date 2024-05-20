import { useState } from 'react';

import {
  CloseButtonIcon,
  HomeIcon,
} from 'assets/SVG';
import classNames from 'classnames';
import { HOME_ROUTE } from 'constants/routes';
import { RiMenu2Fill } from 'react-icons/ri';
import {
  Link,
  useLocation,
} from 'react-router-dom';

import styles from './styles.module.scss';
import { text } from './text';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && (
        <>
          <div className="flex justify-end lg:justify-start items-center gap-4 md:bg-white p-4 w-full font-bold z-10">
            <div className={styles.contentMenu}>
              <Link to={HOME_ROUTE}>
                <div className={styles.home}>
                  <img src={HomeIcon} alt="HomePage" />
                  <span className="md:inline xs:hidden">{text.home}</span>
                </div>
              </Link>

              {/* <Link to={RESULT_ANNOUNCEMENT}>
                <div
                  className={`${styles.home} ${
                    route === RESULT_ANNOUNCEMENT
                      ? styles.active
                      : styles.menuItem
                  }`}
                >
                  {text.results}
                </div>
              </Link>

              <Link to={MEDICAL_FILE_DETAILS}>
                <div
                  className={`${styles.home} ${
                    route === MEDICAL_FILE_DETAILS
                      ? styles.active
                      : styles.menuItem
                  }`}
                >
                  {text.medicalFileDets}
                </div>
              </Link>

              <Link to={PSYCHOLOGY}>
                <div
                  className={`${
                    route === PSYCHOLOGY ? styles.active : styles.menuItem
                  }`}
                >
                  {text.psychology}
                </div>
              </Link>

              <Link to={IMAGING}>
                <div
                  className={`${
                    route === IMAGING ? styles.active : styles.menuItem
                  }`}
                >
                  {text.imaging}
                </div>
              </Link>

              <Link to={SONOGRAPHY}>
                <div
                  className={`${
                    route === SONOGRAPHY ? styles.active : styles.menuItem
                  }`}
                >
                  {text.sonography}
                </div>
              </Link> */}
            </div>
            <div onClick={() => setIsOpen(true)} className="lg:hidden">
              <RiMenu2Fill className="w-[30px] h-[30px]" />
            </div>
          </div>
          {/* hamburger menu in mobile */}

          <div
            className={classNames(
              styles.contentHamburgerMenu,
              isOpen ? "flex" : "hidden"
            )}
          >
            <div>
              <img
                src={CloseButtonIcon}
                alt="HomePage"
                className="bg-white p-1 rounded-full"
                onClick={() => setIsOpen(false)}
              />
            </div>
            <Link to={HOME_ROUTE}>
              <div className={styles.home}>
                <img src={HomeIcon} alt="HomePage" />
                <span className="">{text.home}</span>
              </div>
            </Link>

            {/* <Link to={RESULT_ANNOUNCEMENT}>
              <div
                className={`${styles.home} ${
                  route === RESULT_ANNOUNCEMENT
                    ? styles.active
                    : styles.menuItem
                }`}
              >
                {text.results}
              </div>
            </Link>

            <Link to={MEDICAL_FILE_DETAILS}>
              <div
                className={`${styles.home} ${
                  route === MEDICAL_FILE_DETAILS
                    ? styles.active
                    : styles.menuItem
                }`}
              >
                {text.medicalFileDets}
              </div>
            </Link>

            <Link to={PSYCHOLOGY}>
              <div
                className={`${
                  route === PSYCHOLOGY ? styles.active : styles.menuItem
                }`}
              >
                {text.psychology}
              </div>
            </Link>

            <Link to={IMAGING}>
              <div
                className={`${
                  route === IMAGING ? styles.active : styles.menuItem
                }`}
              >
                {text.imaging}
              </div>
            </Link>

            <Link to={SONOGRAPHY}>
              <div
                className={`${
                  route === SONOGRAPHY ? styles.active : styles.menuItem
                }`}
              >
                {text.sonography}
              </div>
            </Link> */}
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
