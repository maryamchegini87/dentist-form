import { ButtonHTMLAttributes, ReactNode, useState } from "react";

import classNames from "classnames";
import Modal from "components/modal";

import styles from "./styles.module.scss";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  buttonName: string;
  buttonClassName?: string;
  data?: ReactNode;
  icon: string;
}

export const ContentPreview: React.FC<IProps> = ({
  buttonName,
  buttonClassName,
  data,
  icon,
  ...props
}) => {
  const [showContent, setShowContent] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowContent(true)}
        type="button"
        className={classNames(styles.field, buttonClassName)}
        {...props}
      >
        <img src={icon} alt="guideIcon" />
        {buttonName}
      </button>
      <Modal isOpen={showContent} onClose={() => setShowContent(false)}>
        <div>{data}</div>
      </Modal>
    </>
  );
};
