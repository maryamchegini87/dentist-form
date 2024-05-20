import React from "react";

import { ITableData } from "pages/DentalSpecialty";

import styles from "./styles.module.scss";
import { text } from "./text";

interface TableProps {
  tableHead: string[];
  tableData: ITableData[];
  onDelete?: (index: number) => void;
}

const Table: React.FC<TableProps> = ({ tableHead, tableData, onDelete }) => {
  console.log(tableData);
  return (
    <div className={styles.container}>
      <table className={styles.content}>
        <thead className={styles.head}>
          <tr>
            {tableHead.map((header, index) => (
              <th
                key={index}
                scope="col"
                className={`${styles.headContent} ${
                  index === 0 ? styles.firstHead : ""
                } ${index === tableHead.length - 1 ? styles.lastHead : ""}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData?.map((data, index) => (
            <tr key={index}>
              <td scope="row" className={styles.body}>
                {index + 1}
              </td>
              <td className={styles.body}>{data.radioGraphyType}</td>
              <td className={styles.body}>{data.radioGraphyLocation}</td>
              {onDelete && (
                <td className={styles.body}>
                  <button
                    className={styles.buttonDelete}
                    onClick={() => onDelete(index)}
                  >
                    {text.delete}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

// Head Model Sample :

//   headModel = [
//   "ردیف",
//   "نام خانوادگی",
//   "کد ملی",
//   "نام قرارداد",
//   "نام پکیج",
//   ".وضعیت نظر",
//   "امتیاز کلی",
// ];

// Body Model Sample :

//   bodyModel = [
//   {
//     1567914376936: "علی عباسی",
//     6018: "2002222222",
//     1578727281983: "-",
//     1579603635713: "-",
//     1599291157462: "-",
//     1599291426868: "4.5",
//   },
// ];
