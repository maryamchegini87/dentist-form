import {
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  useState,
} from 'react';

import {
  EducationalContentIcon,
  GuideIcon,
} from 'assets/SVG';
import classNames from 'classnames';
import Modal from 'components/modal';
import { IOption } from 'types';

import styles from './styles.module.scss';
import { text } from './text';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  fieldClassName?: string;
  options: IOption[];
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
}

type Ref = HTMLInputElement;

export const RadioButton = forwardRef<Ref, IProps>(
  (
    {
      label,
      labelClassName,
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
            <label className={styles.radioLabel} key={index}>
              <input
                className={styles.radioInput}
                type="radio"
                value={option.value}
                {...props}
                ref={ref}
              />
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
