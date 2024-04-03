import {
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  useState,
} from 'react';

import {
  BarIcon,
  GuideIcon,
} from 'assets/SVG';
import classNames from 'classnames';
import Modal from 'components/modal';

import styles from './styles.module.scss';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  inDivClassName?: string;
  fieldClassName?: string;
  unit?: string;
  isError?: boolean;
  guideContent?: ReactNode;
  archiveContent?: ReactNode;
}

type Ref = HTMLInputElement;

export const TextInput = forwardRef<Ref, IProps>(
  (
    {
      label,
      labelClassName,
      inDivClassName,
      fieldClassName,
      unit,
      isError = false,
      guideContent,
      archiveContent,
      ...props
    },
    ref
  ) => {
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [isArchiveOpen, setIsArchiveOpen] = useState(false);

    return (
      <div className={styles.content}>
        <label
          className={classNames(styles.label, labelClassName)}
          htmlFor={props.id}
        >
          {label}
        </label>
        <div className={classNames(styles.innerDivider, inDivClassName)}>
          <div className={styles.pos}>
            <input
              className={classNames(styles.field, fieldClassName, {
                [styles.fieldError]: isError,
              })}
              {...props}
              ref={ref}
            />
            {!!unit && <span className={styles.span}>{unit}</span>}
          </div>
          {!!guideContent && (
            <div>
              <button
                type="button"
                className={styles.button}
                onClick={() => setIsGuideOpen(true)}
              >
                <img src={GuideIcon} alt="guideIcon" />
              </button>
              <Modal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)}>
                <div>{guideContent}</div>
              </Modal>
            </div>
          )}
          {!!archiveContent && (
            <span>
              <button
                type="button"
                className={styles.button}
                onClick={() => setIsArchiveOpen(true)}
              >
                <img src={BarIcon} />
              </button>
              <Modal
                isOpen={isArchiveOpen}
                onClose={() => setIsArchiveOpen(false)}
              >
                <div>{archiveContent}</div>
              </Modal>
            </span>
          )}
        </div>
      </div>
    );
  }
);
