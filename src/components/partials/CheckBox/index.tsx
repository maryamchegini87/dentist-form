// ------------------------------------------------------------------------------- testing version 2
import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

import { GuideIcon } from "assets/SVG";
import classNames from "classnames";
import Modal from "components/modal";
import { FieldError } from "react-hook-form";
import { IOption } from "types";

import styles from "./styles.module.scss";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  inputClassName?: string;
  fieldClassName?: string;
  questionContent?: string;
  wrapperClassName?: string;
  options: IOption[];
  isError?: false | FieldError | boolean;
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
  value?: string[];
}

type Ref = HTMLInputElement;

export const CheckBox = forwardRef<Ref, IProps>(
  (
    {
      label,
      // labelClassName,
      inputClassName,
      value,
      wrapperClassName,
      fieldClassName,
      options,
      guideContent,
      questionContent,
      isError,
      educationalContent,
      ...props
    },
    ref
  ) => {
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [isEducationalContentOpen, setIsEducationalContentOpen] =
      useState(false);
    // const [showData, setShowData] = useState([]);

    // console.log("value is : ", value);

    // const values = JSON.parse(`${localStorage.getItem("headerData")}`);
    // console.log("values?.[`${props.id}`]", values?.[`${props.id}`]);

    // useEffect(() => {
    //   if (values?.[`${props.id}`] !== undefined) {
    //     setShowData(values?.[`${props.id}`]);
    //   }
    // }, []);

    // console.log(showData);

    return (
      <div
        className={classNames(styles.content, wrapperClassName, {
          [styles.fieldError]: isError,
        })}
      >
        <div className={classNames(styles.questionContent, questionContent)}>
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
        <div
          className={classNames(styles.checkBoxContent, {
            [styles.fieldError]: isError,
          })}
        >
          {options.map((option, index) => (
            <label
              className={classNames(styles.checkBoxLabel, inputClassName, {
                [styles.fieldError]: isError,
              })}
              key={index}
            >
              {value !== (undefined || null) ? (
                <input
                  className={classNames(styles.checkBoxIcon, fieldClassName, {
                    [styles.fieldError]: isError,
                  })}
                  type="checkbox"
                  value={option.value}
                  {...props}
                  checked={
                    Array.isArray(value) &&
                    value.some((item: string) => option.value === item)
                  }
                  // checked={value?.some((item: string) => option.value == item)}
                  ref={ref}
                />
              ) : (
                <input
                  className={classNames(styles.checkBoxIcon, fieldClassName, {
                    [styles.fieldError]: isError,
                  })}
                  type="checkbox"
                  value={option.value}
                  {...props}
                  ref={ref}
                />
              )}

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

// import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

// import { GuideIcon } from "assets/SVG";
// import classNames from "classnames";
// import Modal from "components/modal";
// import { FieldError } from "react-hook-form";
// import { IOption } from "types";

// import styles from "./styles.module.scss";

// interface IProps extends InputHTMLAttributes<HTMLInputElement> {
//   label: string;
//   labelClassName?: string;
//   inputClassName?: string;
//   fieldClassName?: string;
//   questionContent?: string;
//   wrapperClassName?: string;
//   options: IOption[];
//   isError?: false | FieldError | boolean;
//   guideContent?: ReactNode;
//   educationalContent?: ReactNode;
//   value?: string | string[];
//   field?: string[];
// }

// type Ref = HTMLInputElement;

// export const CheckBox = forwardRef<Ref, IProps>(
//   (
//     {
//       label,
//       // labelClassName,
//       inputClassName,
//       // value,
//       wrapperClassName,
//       fieldClassName,
//       options,
//       guideContent,
//       questionContent,
//       isError,
//       educationalContent,
//       ...props
//     },
//     ref
//   ) => {
//     const [isGuideOpen, setIsGuideOpen] = useState(false);
//     const [isEducationalContentOpen, setIsEducationalContentOpen] =
//       useState(false);

//     const values = JSON.parse(`${localStorage.getItem("headerData")}`);

//     return (
//       <div
//         className={classNames(styles.content, wrapperClassName, {
//           [styles.fieldError]: isError,
//         })}
//       >
//         <div className={classNames(styles.questionContent, questionContent)}>
//           <label
//             // className={classNames(styles.label, labelClassName)}
//             htmlFor={props.id}
//           >
//             {label}
//           </label>
//           {!!guideContent && (
//             <div className={styles.guideContent}>
//               <button
//                 type="button"
//                 onClick={() => setIsGuideOpen(true)}
//                 className={styles.guideContentButton}
//               >
//                 <img src={GuideIcon} alt="guideIcon" />
//               </button>
//               <Modal
//                 className=""
//                 isOpen={isGuideOpen}
//                 onClose={() => setIsGuideOpen(false)}
//               >
//                 <div>{guideContent}</div>
//               </Modal>
//             </div>
//           )}
//         </div>
//         <div
//           className={classNames(styles.checkBoxContent, {
//             [styles.fieldError]: isError,
//           })}
//         >
//           {options.map((option, index) => (
//             <label
//               className={classNames(styles.checkBoxLabel, inputClassName, {
//                 [styles.fieldError]: isError,
//               })}
//               key={index}
//             >
//               <input
//                 className={classNames(styles.checkBoxIcon, fieldClassName, {
//                   [styles.fieldError]: isError,
//                 })}
//                 type="checkbox"
//                 value={option.value}
//                 {...props}
//                 checked={values?.[`${props.name}`]?.some(
//                   (item: string) => option.value == item
//                 )}
//                 ref={ref}
//               />
//               <span className={styles.checkBoxOption}>{option.label}</span>
//             </label>
//           ))}
//         </div>
//         {!!educationalContent && (
//           <div>
//             <button
//               type="button"
//               onClick={() => setIsEducationalContentOpen(true)}
//             >
//               ArchiveIcon
//             </button>
//             <Modal
//               className=""
//               isOpen={isEducationalContentOpen}
//               onClose={() => setIsEducationalContentOpen(false)}
//             >
//               <div>{educationalContent}</div>
//             </Modal>
//           </div>
//         )}
//       </div>
//     );
//   }
// );

//--------------------------------------------------------------------------------- Testing version:
// import {
//   forwardRef,
//   InputHTMLAttributes,
//   ReactNode,
//   useEffect,
//   useState,
// } from "react";
// import { Controller, useFormContext, FieldError } from "react-hook-form";
// import { GuideIcon } from "assets/SVG";
// import classNames from "classnames";
// import Modal from "components/modal";
// import { IOption } from "types";

// import styles from "./styles.module.scss";

// interface IProps extends InputHTMLAttributes<HTMLInputElement> {
//   label: string;
//   labelClassName?: string;
//   inputClassName?: string;
//   fieldClassName?: string;
//   questionContent?: string;
//   wrapperClassName?: string;
//   options: IOption[];
//   isError?: false | FieldError | boolean;
//   guideContent?: ReactNode;
//   educationalContent?: ReactNode;
//   name: string;
// }

// type Ref = HTMLInputElement;

// export const CheckBox = forwardRef<Ref, IProps>(
//   (
//     {
//       label,
//       inputClassName,
//       wrapperClassName,
//       fieldClassName,
//       options,
//       guideContent,
//       questionContent,
//       isError,
//       educationalContent,
//       name,
//       ...props
//     },
//     ref
//   ) => {
//     const [isGuideOpen, setIsGuideOpen] = useState(false);
//     const [isEducationalContentOpen, setIsEducationalContentOpen] =
//       useState(false);
//     const { control, setValue } = useFormContext();

//     useEffect(() => {
//       const values = JSON.parse(`${localStorage.getItem("headerData")}`);
//       if (values?.[name]) {
//         setValue(name, values[name]);
//       }
//     }, [name, setValue]);

//     return (
//       <div
//         className={classNames(styles.content, wrapperClassName, {
//           [styles.fieldError]: isError,
//         })}
//       >
//         <div className={classNames(styles.questionContent, questionContent)}>
//           <label htmlFor={props.id}>{label}</label>
//           {!!guideContent && (
//             <div className={styles.guideContent}>
//               <button
//                 type="button"
//                 onClick={() => setIsGuideOpen(true)}
//                 className={styles.guideContentButton}
//               >
//                 <img src={GuideIcon} alt="guideIcon" />
//               </button>
//               <Modal
//                 className=""
//                 isOpen={isGuideOpen}
//                 onClose={() => setIsGuideOpen(false)}
//               >
//                 <div>{guideContent}</div>
//               </Modal>
//             </div>
//           )}
//         </div>
//         <div
//           className={classNames(styles.checkBoxContent, {
//             [styles.fieldError]: isError,
//           })}
//         >
//           <Controller
//             name={name}
//             control={control}
//             render={({ field }) => (
//               <div>
//                 {options.map((option, index) => (
//                   <label
//                     className={classNames(
//                       styles.checkBoxLabel,
//                       inputClassName,
//                       {
//                         [styles.fieldError]: isError,
//                       }
//                     )}
//                     key={index}
//                   >
//                     <input
//                       className={classNames(
//                         styles.checkBoxIcon,
//                         fieldClassName,
//                         {
//                           [styles.fieldError]: isError,
//                         }
//                       )}
//                       type="checkbox"
//                       value={option.value}
//                       checked={field.value?.includes(option.value)}
//                       onChange={(e) => {
//                         const newValue = [...(field.value || [])];
//                         if (e.target.checked) {
//                           newValue.push(option.value);
//                         } else {
//                           const index = newValue.indexOf(option.value);
//                           if (index !== -1) {
//                             newValue.splice(index, 1);
//                           }
//                         }
//                         field.onChange(newValue);
//                       }}
//                       ref={ref}
//                       {...props}
//                     />
//                     <span className={styles.checkBoxOption}>
//                       {option.label}
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             )}
//           />
//         </div>
//         {!!educationalContent && (
//           <div>
//             <button
//               type="button"
//               onClick={() => setIsEducationalContentOpen(true)}
//             >
//               ArchiveIcon
//             </button>
//             <Modal
//               className=""
//               isOpen={isEducationalContentOpen}
//               onClose={() => setIsEducationalContentOpen(false)}
//             >
//               <div>{educationalContent}</div>
//             </Modal>
//           </div>
//         )}
//       </div>
//     );
//   }
// );
<<<<<<< HEAD
=======

// ------------------------------------------------------------------------------- testing version 2
import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

import { GuideIcon } from "assets/SVG";
import classNames from "classnames";
import Modal from "components/modal";
import { FieldError } from "react-hook-form";
import { IOption } from "types";

import styles from "./styles.module.scss";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
  inputClassName?: string;
  fieldClassName?: string;
  questionContent?: string;
  wrapperClassName?: string;
  options: IOption[];
  isError?: false | FieldError | boolean;
  guideContent?: ReactNode;
  educationalContent?: ReactNode;
  value?: string[];
}

type Ref = HTMLInputElement;

export const CheckBox = forwardRef<Ref, IProps>(
  (
    {
      label,
      // labelClassName,
      inputClassName,
      value,
      wrapperClassName,
      fieldClassName,
      options,
      guideContent,
      questionContent,
      isError,
      educationalContent,
      ...props
    },
    ref
  ) => {
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [isEducationalContentOpen, setIsEducationalContentOpen] =
      useState(false);
    // const [showData, setShowData] = useState([]);

    // const values = JSON.parse(`${localStorage.getItem("headerData")}`);
    // console.log("values?.[`${props.id}`]", values?.[`${props.id}`]);

    // useEffect(() => {
    //   if (values?.[`${props.id}`] !== undefined) {
    //     setShowData(values?.[`${props.id}`]);
    //   }
    // }, []);

    // console.log(showData);

    return (
      <div
        className={classNames(styles.content, wrapperClassName, {
          [styles.fieldError]: isError,
        })}
      >
        <div className={classNames(styles.questionContent, questionContent)}>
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
        <div
          className={classNames(styles.checkBoxContent, {
            [styles.fieldError]: isError,
          })}
        >
          {options.map((option, index) => (
            <label
              className={classNames(styles.checkBoxLabel, inputClassName, {
                [styles.fieldError]: isError,
              })}
              key={index}
            >
              {value !== (undefined || null) ? (
                <input
                  className={classNames(styles.checkBoxIcon, fieldClassName, {
                    [styles.fieldError]: isError,
                  })}
                  type="checkbox"
                  value={option.value}
                  {...props}
                  checked={value?.some((item: string) => option.value == item)}
                  ref={ref}
                />
              ) : (
                <input
                  className={classNames(styles.checkBoxIcon, fieldClassName, {
                    [styles.fieldError]: isError,
                  })}
                  type="checkbox"
                  value={option.value}
                  {...props}
                  ref={ref}
                />
              )}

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
>>>>>>> 1b4bb82bf112b989bb84759b2b87c6fa49d1f1ca
