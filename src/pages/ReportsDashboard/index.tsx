import { useState } from "react";

import classNames from "classnames";
import { DateInput } from "components/dateInput";
import { Button, TextInput } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { Dashboard_Show_Table_JobId } from "constants/services";
import { ReportsDashboardDto } from "dto/ReportsDashboardDto.dto";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useQuery } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

const ReportsDashboard = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useForm<ReportsDashboardDto>({
    mode: "all",
    resolver: classValidatorResolver(ReportsDashboardDto),
  });

  const pageSize = +5;
  const [page, setPage] = useState(1);
  const limit = pageSize;
  const offset = pageSize * (page - 1);

  // get data table from server \\
  const {
    data: tableData,
    isError,
    // isSuccess,
  } = useQuery({
    queryKey: ["getDataTable", Dashboard_Show_Table_JobId],
    queryFn: () =>
      requestFunction({
        jobId: Dashboard_Show_Table_JobId,
        dataInfo: { offset, limit },
        page: page,
        pageSize: pageSize,
      }),
  });

  return (
    <form className={styles.container}>
      {isError && <Toastify id={25} getError={isError} />}
      <DateInput
        label={text.fromDate}
        id="5143"
        control={control}
        isError={!!errors[5143]}
        {...register("5143")}
      />
      <DateInput
        label={text.upToDate}
        id="5144"
        control={control}
        isError={!!errors["5144"]}
        {...register("5144")}
      />
      <TextInput
        label={text.nationalCode}
        id="6018"
        isError={!!errors[6018]}
        {...register("6018")}
      />
      <Button
        type="button"
        buttonName={text.searchButton}
        fieldClassName="w-full"
      />
      {tableData?.data ? (
        <div className={styles.tableContainer}>
          {/* table start */}
          <div className={styles.tableContent}>
            <table className={styles.table}>
              <thead className={styles.tableHead}>
                <tr className="table-row">
                  <th className={styles.firstTableHeadItem}>{text.row}</th>
                  <th className={styles.centerTableHeadItem}>
                    {text.fullName}
                  </th>
                  <th className={styles.centerTableHeadItem}>{text.gender}</th>
                  <th className={styles.centerTableHeadItem}>
                    {text.acceptDate}
                  </th>
                  <th className={styles.centerTableHeadItem}>
                    {text.statusVisit}
                  </th>
                  <th className={styles.centerTableHeadItem}>
                    {text.statusOpg}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.tableRowBody}>
                  {tableData?.data?.map(() => (
                    <td scope="row" className={styles.tableBodyItem}>
                      {/* {data[12165]} */}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>

            <div className={styles.paginationContent}>
              <button
                type="button"
                className={
                  page === 1
                    ? `${styles.disabledButton}`
                    : `${styles.activeButton}`
                }
                onClick={() => setPage((old) => Math.max(old - 1, 0))}
                disabled={page === 1}
              >
                {text.previousPage}
              </button>
              <p className={styles.pageTextContent}>{page}</p>
              <button
                type="button"
                className={
                  page === 10
                    ? `${styles.disabledButton}`
                    : `${styles.activeButton}`
                }
                onClick={() => {
                  setPage((old) => old + 1);
                }}
                // disabled={userTableData?.length < pageSize}
              >
                {text.nextPage}
              </button>
              {/* {isFetching ? <SquareSpinner /> : null} */}
            </div>
          </div>
          {/* table end */}
        </div>
      ) : (
        <div
          className={classNames(
            styles.tableContainer,
            `bg-white py-5 rounded-lg border-2`
          )}
        >
          <Spinner />
        </div>
      )}
    </form>
  );
};

export default ReportsDashboard;
