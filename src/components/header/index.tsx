// Import necessary dependencies and components
import { useEffect, useState } from "react";

import Modal from "components/modal";
import { Button, RadioButton, TextInput } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { Show_Header_Table_JobId } from "constants/services";
import { HeaderDto } from "dto/HeaderDto.dto";
import { serviceStatusOptions } from "models/Header";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { UseMutateFunction, useQuery } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  mutate: UseMutateFunction<unknown, Error, HeaderDto, unknown>;
  pending: boolean;
  error: boolean;
  getUserData?: () => void;
}

interface ITableData {
  fn: string; //full name
  "6620": string; // national code
  "4946": string; // gender
  "4944": string; // date of birth
  status: string; // status
  id_: number;
}

const Header: React.FC<IProps> = ({ mutate, pending }) => {
  const [isShow, setIsShow] = useState(false);
  const [userTableData, setUserTableData] = useState<ITableData[]>([]);
  const { register, handleSubmit } = useForm<HeaderDto>({
    mode: "all",
    resolver: classValidatorResolver(HeaderDto),
  });
  const pageSize = +5;
  const [page, setPage] = useState(1);
  const limit = pageSize;
  const offset = pageSize * (page - 1);

  const {
    data: tableData,
    isSuccess: tableDataSuccess,
    isLoading: tableDataLoading,
    isError: tableDataError,
    isFetching,
  } = useQuery({
    queryKey: ["userData", Show_Header_Table_JobId, { page, pageSize }],
    queryFn: () =>
      requestFunction({
        jobId: Show_Header_Table_JobId,
        dataInfo: { offset, limit },
        page: page,
        pageSize: pageSize,
      }),
  });

  useEffect(() => {
    if (
      tableDataSuccess &&
      tableData &&
      !tableData.error &&
      tableData.data !== undefined
    ) {
      const newData = tableData.data;
      setUserTableData(newData);
    }
  }, [tableData, tableDataSuccess]);

  // Handle form submission
  const onSubmit = (data: HeaderDto) => {
    mutate(data);
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      {tableDataError && <Toastify id={2} getError={tableDataError} />}
      <div className={styles.content}>
        <TextInput label={text.rfId} id="6365" {...register("6365")} />
        <TextInput label={text.familyName} id="4942" {...register("4942")} />
        <TextInput label={text.nationalCode} id="6018" {...register("6018")} />
      </div>
      <RadioButton
        label={text.medicalStatus}
        options={serviceStatusOptions}
        id="1585472454126"
        {...register("1585472454126")}
      />
      <Button
        fieldClassName="w-full"
        type="submit"
        buttonName={text.show}
        isLoading={pending}
        onClick={() => setIsShow(true)}
      />
      {isShow && (
        <Modal isOpen onClose={() => setIsShow(false)} className="w-2/3">
          <div className={styles.tableContent}>
            <table className={styles.table}>
              <thead className={styles.tableHead}>
                <tr className="table-row">
                  <th className={styles.firstTableHeadItem}>{text.row}</th>
                  <th className={styles.centerTableHeadItem}>
                    {text.fullName}
                  </th>
                  <th className={styles.centerTableHeadItem}>
                    {text.nationalCode}
                  </th>
                  <th className={styles.centerTableHeadItem}>{text.gender}</th>
                  <th className={styles.centerTableHeadItem}>
                    {text.dateBirthday}
                  </th>
                  <th className={styles.lastTableHeadItem}>
                    {text.medicalStatus}
                  </th>
                </tr>
              </thead>
              <tbody>
                {userTableData?.map((row, index) => (
                  <tr
                    key={index}
                    className={styles.tableRowBody}
                    // onClick={testMutate}
                  >
                    <td scope="row" className={styles.tableBodyItem}>
                      {page * 5 - 5 + index + 1}
                    </td>
                    <td className={styles.tableBodyItem}>{row["fn"]}</td>
                    <td className={styles.tableBodyItem}>{row["6620"]}</td>
                    <td className={styles.tableBodyItem}>{row["4946"]}</td>
                    <td className={styles.tableBodyItem}>{row["4944"]}</td>
                    <td className={styles.tableBodyItem}>{row["status"]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Pagination controls */}
            <div className={styles.paginationContent}>
              <button
                className={
                  page === 1
                    ? `${styles.disabledButton}`
                    : `${styles.activeButton}`
                }
                onClick={() => setPage((old) => old - 1)}
                disabled={page === 1}
              >
                {text.previousPage}
              </button>
              <p className={styles.pageTextContent}>Page {page}</p>
              <button
                className={
                  userTableData?.length < pageSize
                    ? `${styles.disabledButton}`
                    : `${styles.activeButton}`
                }
                onClick={() => {
                  setPage((old) => old + 1);
                  console.log(pageSize * (page - 1));
                }}
                disabled={userTableData?.length < pageSize || isFetching}
              >
                {text.nextPage}
              </button>
              {isFetching || (tableDataLoading && <Spinner />)}
            </div>
          </div>
        </Modal>
      )}
    </form>
  );
};

export default Header;
