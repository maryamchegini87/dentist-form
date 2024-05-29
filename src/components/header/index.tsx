// Import necessary dependencies and components
import { MouseEventHandler, SetStateAction, useEffect, useState } from "react";

import Modal from "components/modal";
import { Button, RadioButton, TextInput } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { HeaderDto } from "dto/HeaderDto.dto";
import { serviceStatusOptions } from "models/Header";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import {
  UseMutateFunction,
  useMutation,
  useQuery,
} from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  mutate?: UseMutateFunction<unknown, Error, HeaderDto, unknown>;
  nationalCodeMutate?: MouseEventHandler<HTMLTableRowElement> | undefined;
  rfIdMutate?: MouseEventHandler<HTMLTableRowElement> | undefined;
  pending?: boolean;
  isShow?: boolean;
  error?: boolean;
  getUserData?: () => void;
  setRender: (value: SetStateAction<boolean>) => void;
  ShowJobId: number;
  Get_ById_JobId: number;
  Get_RfId_JobId: number;
}

interface ITableData {
  fn: string; //full name
  "6483": number; // national code hidden by default
  "6620": string; // national code
  "4946": string; // gender
  "4944": string; // date of birth
  status: string; // status
  id_: number;
}

const Header: React.FC<IProps> = ({
  ShowJobId,
  Get_ById_JobId,
  Get_RfId_JobId,
  setRender,
}) => {
  const [isShow, setIsShow] = useState(false);
  const [nationalCode, setNationalCode] = useState("");
  const [userTableData, setUserTableData] = useState<ITableData[]>([]);
  const { register, reset } = useForm<HeaderDto>({
    mode: "all",
    resolver: classValidatorResolver(HeaderDto),
  });

  const pageSize = +5;
  const [page, setPage] = useState(1);
  const limit = pageSize;
  const offset = pageSize * (page - 1);

  // get taleData //

  const {
    data: tableData,
    isSuccess: tableDataSuccess,
    // isLoading: tableDataLoading,
    isError: tableDataError,
    isFetching,
  } = useQuery({
    queryKey: ["userData", ShowJobId, { page, pageSize }],
    queryFn: () =>
      requestFunction({
        jobId: ShowJobId,
        dataInfo: { offset, limit },
        page: page,
        pageSize: pageSize,
      }),
  });

  // request function getById //

  const { mutate: nationalCodeMutate, isError: nationalCodeError } =
    useMutation({
      mutationKey: ["postUserData", Get_ById_JobId],
      mutationFn: async (dataInfo: object) => {
        const response = await requestFunction({
          jobId: Get_ById_JobId,
          dataInfo,
        });
        console.log("response get_ById_JobId", response);
        if (response.data.length !== 0) {
          localStorage.setItem("headerData", JSON.stringify(response.data));
          setIsShow(false);
          setRender((prev) => !prev);
        }
        return response.data;
      },
      onSuccess: () => {
        setIsShow(false);
        const values = JSON.parse(`${localStorage.getItem("headerData")}`);
        if (values) {
          reset({
            "4942": `${values[4941]} ${values[4942]}`,
            "6018": values[6018],
            "1585472454126": values[1585472454126],
          });
        }
      },
    });

  // request function getById //

  const { mutate: rfIdMutate, isError: rfIdError } = useMutation({
    mutationKey: ["postUserData", Get_RfId_JobId],
    mutationFn: async (dataInfo: object) => {
      const response = await requestFunction({
        jobId: Get_RfId_JobId,
        dataInfo,
      });
      if (response.data.length !== 0) {
        localStorage.setItem("headerData", JSON.stringify(response.data));
        setIsShow(false);
        setRender((prev) => !prev);
      }
      return response.data;
    },
    onSuccess: () => {
      setIsShow(false);
      setRender((prev) => !prev);
      const values = JSON.parse(`${localStorage.getItem("headerData")}`);
      if (values) {
        reset({
          "4942": `${values[4941]} ${values[4942]}`,
          "6018": values[6018],
          "1585472454126": values[1585472454126],
        });
      }
    },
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

  const values = JSON.parse(`${localStorage.getItem("headerData")}`);

  return (
    <form className={styles.container}>
      {tableDataError && <Toastify id={1} getError={tableDataError} />}
      {nationalCodeError && <Toastify id={2} getError={nationalCodeError} />}
      {rfIdError && <Toastify id={16} getError={rfIdError} />}
      <div className={styles.content}>
        <TextInput
          label={text.rfId}
          id="6365"
          onChange={(e) => {
            const dataInfo = { "1558737412305": e.target.value };
            rfIdMutate(dataInfo);
          }}
        />
        <TextInput label={text.fullName} id="4942" {...register("4942")} />
        <TextInput
          label={text.nationalCode}
          id="6018"
          value={values && nationalCode}
          {...register("6018")}
        />
      </div>
      <RadioButton
        label={text.medicalStatus}
        options={serviceStatusOptions}
        id="1585472454126"
        {...register("1585472454126")}
      />
      <Button
        fieldClassName="w-full"
        type="button"
        buttonName={text.show}
        // isLoading={pending}
        onClick={() => setIsShow(true)}
      />
      {isShow && (
        <Modal isOpen onClose={() => setIsShow(false)} className="w-2/3">
          {tableDataSuccess ? (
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
                    <th className={styles.centerTableHeadItem}>
                      {text.gender}
                    </th>
                    <th className={styles.centerTableHeadItem}>
                      {text.dateBirthday}
                    </th>
                    <th className={styles.lastTableHeadItem}>
                      {text.medicalStatus}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {userTableData.map((row, index) => (
                    <tr
                      key={index}
                      className={styles.tableRowBody}
                      onClick={() => {
                        nationalCodeMutate({ "6483": row["6483"] });
                        setNationalCode(`${row["6620"]}`);
                      }}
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
                  type="button"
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
                  type="button"
                  className={
                    userTableData.length < pageSize
                      ? `${styles.disabledButton}`
                      : `${styles.activeButton}`
                  }
                  onClick={() => {
                    setPage((old) => old + 1);
                    console.log(pageSize * (page - 1));
                  }}
                  disabled={userTableData.length < pageSize || isFetching}
                >
                  {text.nextPage}
                </button>
              </div>
            </div>
          ) : (
            <Spinner />
          )}
        </Modal>
      )}
    </form>
  );
};

export default Header;
