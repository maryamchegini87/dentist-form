import { LeftIcon } from "assets/SVG";

import styles from "./styles.module.scss";

interface IProps {
  title: string;
  headerIcon: string;
}

const Card: React.FC<IProps> = ({ title, headerIcon }) => {
  return (
    <div className={styles.container}>
      <img src={headerIcon} />
      <div className={styles.content}>
        <h2>{title}</h2>
        <img src={LeftIcon} />
      </div>
    </div>
  );
};

export default Card;
