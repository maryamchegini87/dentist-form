import { useEffect, useState } from "react";

import { DateInput } from "components/dateInput";
import Loading from "components/loading";
import { Button, TextInput } from "components/partials";
import Toastify from "components/toastify";
import { Dashboard_Show_Table_JobId } from "constants/services";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useForm } from "react-hook-form";
import { DateObject } from "react-multi-date-picker";
import { requestFunction } from "services/functions";

import { useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface ITableData {
  "5143": string | null;
  from_date: string | null;
  "5144": string | null;
  end_date: string | null;
  "6620": string | null;
  limit: number;
  offset: number;
}

const Dashboard: React.FC = () => {
  const [isRequired, setIsRequired] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [date, setDate] = useState({});
  const [totalItems, setTotalItems] = useState(0); // Total number of items
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    watch,
    reset,
  } = useForm<ITableData>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const pageSize = 10;
  const [page, setPage] = useState(1);

  const convertDate = (unixts: string) => {
    const dater = new Date(unixts);
    const fdate = dater.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    return fdate;
  };

  useEffect(() => {
    watch("5144") !== undefined && setIsRequired(true);
    watch("5143") !== undefined && setIsRequired(false);
    const convertedDate = new DateObject().convert(persian, persian_fa);
    setDate(convertedDate.format());
  }, [watch("5144"), watch("5143")]);

  const {
    mutate,
    isError: tableDataError,
    isPending: tableDataPending,
  } = useMutation({
    mutationKey: ["postUserData", Dashboard_Show_Table_JobId],
    mutationFn: async (dataInfo: object) => {
      const response = await requestFunction({
        jobId: Dashboard_Show_Table_JobId,
        dataInfo,
        page: page,
        pageSize: pageSize,
      });
      if (response && response.data !== undefined) {
        setTableData(response.data);
        setTotalItems(response.data);
      }
      return response.data;
    },
  });

  useEffect(() => {
    const fetchData = () => {
      const newDataInfo = {
        limit: pageSize,
        offset: pageSize * (page - 1),
      };
      mutate(newDataInfo);
    };
    fetchData();
  }, [page]);

  const onSubmit = (data: ITableData) => {
    const newDataInfo = {
      from_date: data.from_date || null,
      end_date: data.end_date || (date as string),
      "6620": data["6620"] || null,
      limit: pageSize,
      offset: pageSize * (page - 1),
    };

    if (!data.from_date && !data.end_date && !data["6620"]) {
      mutate(newDataInfo);
      reset();
      // console.log("first if");
    } else {
      setPage(1);
      mutate(newDataInfo);
      reset();
      // console.log("last else");
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      {tableDataError && <Toastify id={25} getError={tableDataError} />}

      <DateInput
        label={text.fromDate}
        id="from_date"
        control={control}
        isError={!!errors["5143"] || isRequired}
        {...register("from_date")}
      />

      {watch("from_date") == undefined && (
        <DateInput
          label={text.upToDate}
          id="end_date"
          control={control}
          isError={!!errors["5144"]}
          {...register("end_date")}
        />
      )}

      {watch("from_date") !== undefined && (
        <DateInput
          label={text.upToDate}
          id="end_date"
          control={control}
          isError={!!errors["5144"]}
          {...register("end_date")}
          values={date}
        />
      )}
      <TextInput
        label={text.nationalCode}
        id="6620"
        isError={!!errors[6620]}
        {...register("6620")}
      />
      <Button
        type="submit"
        buttonName={text.searchButton}
        fieldClassName="w-full"
      />
      <div className={styles.tableContainer}>
        {tableDataPending ? (
          <div className="flex justify-center items-center bg-white rounded-lg w-full h-[300px]">
            <Loading />
          </div>
        ) : (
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
                  <th className={styles.lastTableHeadItem}>
                    {text.statusVisit}
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData?.map((data, index: number) => (
                  <tr key={index} className={styles.tableRowBody}>
                    <td scope="row" className={styles.tableBodyItem}>
                      {page * pageSize - pageSize + index + 1}
                    </td>
                    <td className={styles.tableBodyItem}>{data["fn"]}</td>
                    <td className={styles.tableBodyItem}>{data["4946"]}</td>
                    <td className={styles.tableBodyItem}>
                      {convertDate(data["date_paziresh"])}
                    </td>
                    <td className={styles.tableBodyItem}>{data["vazeiat"]}</td>
                  </tr>
                ))}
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
                onClick={() => handlePageChange(Math.max(page - 1, 1))}
                disabled={page === 1}
              >
                {text.previousPage}
              </button>
              <p className={styles.pageTextContent}>{page}</p>
              <button
                type="button"
                className={
                  page * pageSize >= totalItems
                    ? `${styles.disabledButton}`
                    : `${styles.activeButton}`
                }
                onClick={() => handlePageChange(page + 1)}
                disabled={
                  tableData?.length < pageSize || pageSize * (page - 1) === 0
                }
              >
                {text.nextPage}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
};

export default Dashboard;
