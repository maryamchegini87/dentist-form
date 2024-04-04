import React, { TextareaHTMLAttributes } from "react";

import classNames from "classnames";

import styles from "./styles.module.scss";

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  labelClassName?: string;
  fieldClassName?: string;
  isError?: boolean;
}

const Textarea: React.FC<IProps> = ({
  label,
  labelClassName,
  isError,
  fieldClassName,
  ...props
}) => {
  return (
    <div className={styles.content}>
      <label
        htmlFor={props.id}
        className={classNames(styles.label, labelClassName)}
      >
        {label}
      </label>
      <textarea
        className={classNames(styles.field, fieldClassName, {
          [styles.fieldError]: isError,
        })}
        {...props}
      />
    </div>
  );
};

export default Textarea;
