import React from "react";

import styles from "./styles.module.scss";

interface TableProps {
  tableHead: string[];
  tableBody: Record<string, string | number>[];
}

const Table: React.FC<TableProps> = ({ tableHead, tableBody }) => {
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
          {tableBody.map((data, index) => (
            <tr key={index}>
              <td className={styles.body}>{index + 1}</td>
              {Object.values(data).map((value, index) => (
                <td key={index} className={styles.body}>
                  {value}
                </td>
              ))}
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
