import { ErrorPageSVG } from "assets/SVG";

import styles from "./styles.module.scss";
import { text } from "./text";

interface ErrorPageProps {
  statusCode?: number;
  message?: string;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ statusCode, message }) => {
  return (
    <div className={styles.content}>
      <img src={ErrorPageSVG} alt="Not Found!" />
      <h1 className={styles.header}>{`${text.staticErrorTitle}`}</h1>
      <p className={styles.description}>{`${text.staticErrorMessage}`}</p>
      {statusCode && <h2 className={styles.header}>{statusCode}</h2>}
      {message && <p className={styles.description}>{message}</p>}
    </div>
  );
};

export default ErrorPage;
