import { ButtonHTMLAttributes, ReactNode, useState } from "react";

import { EducationalContentIcon, GuideIcon } from "assets/SVG";
import classNames from "classnames";
import Modal from "components/modal";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  buttonName: string;
  contentClassName?: string;
  fieldClassName?: string;
  isLoading?: boolean;
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
}

export const Button: React.FC<IProps> = ({
  buttonName,
  contentClassName,
  fieldClassName,
  isLoading,
  guideContent,
  educationalContent,
  ...props
}) => {
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isEducationalContentOpen, setIsEducationalContentOpen] =
    useState(false);

  return (
    <div className={classNames(styles.content, contentClassName)}>
      <button
        className={classNames(styles.field, fieldClassName, {
          [`disabled`]: isLoading,
        })}
        {...props}
      >
        {!!guideContent && (
          <div>
            <div onClick={() => setIsGuideOpen(true)}>
              <img src={GuideIcon} alt="guideIcon" />
            </div>
            <Modal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)}>
              <div>{guideContent}</div>
            </Modal>
          </div>
        )}
        {buttonName}
      </button>
      {!!educationalContent && (
        <div className={styles.educationalContentWrapper}>
          <button
            type="button"
            className={styles.educationalContentButton}
            onClick={() => setIsEducationalContentOpen(true)}
          >
            <img src={EducationalContentIcon} alt="educationalContentIcon" />
            <p>{text.readMore}</p>
          </button>
          <Modal
            isOpen={isEducationalContentOpen}
            onClose={() => setIsEducationalContentOpen(false)}
          >
            <div>{educationalContent}</div>
          </Modal>
        </div>
      )}
    </div>
  );
};
