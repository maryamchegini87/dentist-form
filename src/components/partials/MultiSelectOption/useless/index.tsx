// import { forwardRef, ReactNode, Ref, useState } from "react";

// import { GuideIcon } from "assets/SVG";
// import classNames from "classnames";
// import Modal from "components/modal";
// import { Control, Controller, FieldValues, Path } from "react-hook-form";
// import Select, { GroupBase, SelectInstance } from "react-select";
// import { IOption } from "types";

// import styles from "./styles.module.scss";
// import { text } from "./text";

// interface IProps<T extends FieldValues> {
//   label: string;
//   labelClassName?: string;
//   id: Path<T>;
//   selectClassName?: string;
//   options: IOption[];
//   isError?: boolean;
//   control: Control<T, unknown>;
//   guideContent?: ReactNode | string;
//   // archiveContent?: ReactNode;
//   educationalContent?: ReactNode;
// }

// export const UselessMultiSelectOption = forwardRef(function <
//   T extends FieldValues
// >(
//   {
//     label,
//     id,
//     labelClassName,
//     selectClassName,
//     control,
//     options,
//     isError,
//     guideContent,
//     // archiveContent,
//     educationalContent,
//   }: IProps<T>,
//   ref: Ref<SelectInstance<IOption, true, GroupBase<IOption>>>
// ) {
//   const [isGuideOpen, setIsGuideOpen] = useState(false);
//   // const [isArchiveOpen, setIsArchiveOpen] = useState(false);
//   const [isEducationalContentOpen, setIsEducationalContentOpen] =
//     useState(false);

//   return (
//     <div className={styles.content}>
//       <div className={styles.questionContent}>
//         <label
//           htmlFor={id}
//           className={classNames(styles.label, `${labelClassName}`)}
//         >
//           {label}
//         </label>
//         {!!guideContent && (
//           <div className={styles.guideContent}>
//             <button
//               className={styles.guideContentButton}
//               onClick={() => setIsGuideOpen(true)}
//             >
//               <img src={GuideIcon} alt="guideIcon" />
//             </button>

//             <Modal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)}>
//               <div>{guideContent}</div>
//             </Modal>
//           </div>
//         )}
//       </div>

//       <Controller
//         name={id}
//         control={control}
//         render={({ field: { onChange, onBlur, value } }) => (
//           <Select
//             classNames={{
//               control: (state) =>
//                 state.isFocused ? "border-red-600" : "border-grey-300",
//             }}
//             unstyled
//             isMulti
//             isClearable
//             isRtl
//             blurInputOnSelect
//             id={id}
//             hideSelectedOptions
//             isSearchable
//             tabSelectsValue
//             placeholder={text.selectOneOrMore}
//             options={options}
//             className={classNames(styles.field, `${selectClassName}`, {
//               [styles.fieldError]: isError,
//             })}
//             styles={{}}
//             classNamePrefix="select"
//             value={options.filter((option) => value?.includes(option.value))}
//             onChange={(val) => {
//               // When the value changes, react-select returns an array of items which we map to their string values
//               onChange(val.map((item) => item.value));
//             }}
//             onBlur={onBlur}
//             ref={ref}
//           />
//         )}
//       />

//       {/* {!!archiveContent && (
//         <div>
//           <button onClick={() => setIsArchiveOpen(true)}>ArchiveIcon</button>

//           <Modal isOpen={isArchiveOpen} onClose={() => setIsArchiveOpen(false)}>
//             <div>{archiveContent}</div>
//           </Modal>
//         </div>
//       )} */}
//       {!!educationalContent && (
//         <div className={styles.educationalContentWrapper}>
//           <button
//             className={styles.educationalContentButton}
//             onClick={() => setIsEducationalContentOpen(true)}
//           >
//             ArchiveIcon
//           </button>
//           <Modal
//             isOpen={isEducationalContentOpen}
//             onClose={() => setIsEducationalContentOpen(false)}
//           >
//             <div>{educationalContent}</div>
//           </Modal>
//         </div>
//       )}
//     </div>
//   );
// });
