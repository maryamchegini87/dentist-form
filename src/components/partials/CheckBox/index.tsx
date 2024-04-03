import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

import { GuideIcon } from "assets/SVG";
import classNames from "classnames";
import Modal from "components/modal";
import { IOption } from "types";

import styles from "./styles.module.scss";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  fieldClassName?: string;
  options: IOption[];
  isError?: boolean;
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
}

type Ref = HTMLInputElement;

export const CheckBox = forwardRef<Ref, IProps>(
  (
    {
      label,
      // labelClassName,
      fieldClassName,
      options,
      guideContent,
      educationalContent,
      ...props
    },
    ref
  ) => {
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [isEducationalContentOpen, setIsEducationalContentOpen] =
      useState(false);

    return (
      <div className={styles.content}>
        <div className={styles.questionContent}>
          <label
            // className={classNames(styles.label, labelClassName)}
            htmlFor={props.id}
          >
            {label}
          </label>
          {!!guideContent && (
            <div className={styles.guideContent}>
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className={styles.guideContentButton}
              >
                <img src={GuideIcon} alt="guideIcon" />
              </button>
              <Modal
                className=""
                isOpen={isGuideOpen}
                onClose={() => setIsGuideOpen(false)}
              >
                <div>{guideContent}</div>
              </Modal>
            </div>
          )}
        </div>
        <div className={styles.checkBoxContent}>
          {options.map((option, index) => (
            <label className={styles.checkBoxLabel} key={index}>
              <input
                className={classNames(styles.checkBoxIcon, fieldClassName)}
                type="checkbox"
                value={option.value}
                {...props}
                ref={ref}
              />
              <span className={styles.checkBoxOption}>{option.label}</span>
            </label>
          ))}
        </div>
        {!!educationalContent && (
          <div>
            <button
              type="button"
              onClick={() => setIsEducationalContentOpen(true)}
            >
              ArchiveIcon
            </button>
            <Modal
              className=""
              isOpen={isEducationalContentOpen}
              onClose={() => setIsEducationalContentOpen(false)}
            >
              <div>{educationalContent}</div>
            </Modal>
          </div>
        )}
      </div>
    );
  }
);
