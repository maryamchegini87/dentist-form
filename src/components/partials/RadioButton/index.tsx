import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

import { EducationalContentIcon, GuideIcon } from "assets/SVG";
import classNames from "classnames";
import Modal from "components/modal";
import { IOption } from "types";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  fieldClassName?: string;
  wrapperClassName?: string;
  buttonClassName?: string;
  questionContentStyles?: string;
  radioButtonWrapper?: string;
  options: IOption[];
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
  isError?: boolean;
  value?: string;
}

type Ref = HTMLInputElement;

export const RadioButton = forwardRef<Ref, IProps>(
  (
    {
      label,
      labelClassName,
      fieldClassName,
      buttonClassName,
      wrapperClassName,
      questionContentStyles,
      options,
      value,
      isError,
      guideContent,
      educationalContent,
      // radioButtonWrapper,
      ...props
    },
    ref
  ) => {
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [isEducationalContentOpen, setIsEducationalContentOpen] =
      useState(false);

    return (
      <div className={classNames(styles.content, wrapperClassName)}>
        <div
          className={classNames(styles.questionContent, questionContentStyles)}
        >
          <label
            className={classNames(styles.label, labelClassName)}
            htmlFor={props.id}
          >
            {label}
          </label>
          {!!guideContent && (
            <div className={styles.guideContent}>
              <button
                type="button"
                className={styles.guideContentButton}
                onClick={() => setIsGuideOpen(true)}
              >
                <img src={GuideIcon} alt="guideIcon" />
              </button>
              <Modal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)}>
                <div>{guideContent}</div>
              </Modal>
            </div>
          )}
        </div>
        <div className={classNames(styles.radioContent, fieldClassName)}>
          {options.map((option, index) => (
            <label
              className={classNames(styles.radioLabel, buttonClassName, {
                [styles.fieldError]: isError,
              })}
              key={index}
            >
              {value ? (
                <input
                  className={classNames(styles.radioInput)}
                  type="radio"
                  value={option.value}
                  checked={value == option.value}
                  {...props}
                  ref={ref}
                />
              ) : (
                <input
                  className={classNames(styles.radioInput)}
                  type="radio"
                  value={option.value}
                  {...props}
                  ref={ref}
                />
              )}

              <span className={styles.radioSpan}>{option.label}</span>
            </label>
          ))}
        </div>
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
  }
);
