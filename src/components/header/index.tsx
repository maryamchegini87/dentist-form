// Import necessary dependencies and components
import { MouseEventHandler, SetStateAction, useEffect, useState } from "react";

// import classNames from "classnames";
import Modal from "components/modal";
import { Button, RadioButton, TextInput } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { HeaderDto } from "dto/HeaderDto.dto";
import { serviceStatusOptions } from "models/Header";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { UseMutateFunction, useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  mutate?: UseMutateFunction<unknown, Error, HeaderDto>;
  nationalCodeMutate?: MouseEventHandler<HTMLTableRowElement> | undefined;
  rfIdMutate?: MouseEventHandler<HTMLTableRowElement> | undefined;
  pending?: boolean;
  isShow?: boolean;
  error?: boolean;
  getUserData?: () => void;
  setRender: (value: SetStateAction<boolean>) => void;
  Get_ById_JobId: number;
  Get_RfId_JobId: number;
  ShowJobId: number;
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

interface IForm {
  "6365": string;
  "4941": null | string;
  "4942": null | string;
  "6620": null | string;
  "1585472454126": null | string;
  limit: number;
  offset: number;
}

const Header: React.FC<IProps> = ({
  Get_ById_JobId,
  Get_RfId_JobId,
  ShowJobId,
  setRender,
}) => {
  const [isShow, setIsShow] = useState(false);
  const [userTableData, setUserTableData] = useState<ITableData[]>([]);
  const { register, setValue, handleSubmit, reset } = useForm<IForm>({
    mode: "all",
  });

  const pageSize = 5;
  const [page, setPage] = useState(1);
  const limit = pageSize;
  const offset = pageSize * (page - 1);

  // request function getById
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
          setPage(1);
          setRender((prev) => !prev);
        }
        return response.data;
      },
      onSuccess: () => {
        setIsShow(false);
        setPage(1);
      },
    });

  // request function getByRfId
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
    },
  });

  // request function search by nationalCode and lastName || get all table data
  const {
    mutate: searchMutate,
    isError: searchError,
    isSuccess: searchSuccess,
  } = useMutation({
    mutationKey: ["postUserData", ShowJobId],
    mutationFn: async (dataInfo: object) => {
      const response = await requestFunction({
        jobId: ShowJobId,
        dataInfo,
        page: page,
        pageSize: pageSize,
      });
      if (response.data !== undefined) {
        setUserTableData(response.data);
        console.log(response.data);
      }
      return response.data;
    },
  });

  // Fetch data whenever the page changes
  useEffect(() => {
    const fetchTableData = () => {
      const newDataInfo = {
        limit: limit,
        offset: offset,
      };
      searchMutate(newDataInfo);
    };
    fetchTableData();
  }, [page]);

  // Populate form data from local storage
  useEffect(() => {
    const userDataHeader = JSON.parse(
      localStorage.getItem("userDataHeader") || "{}"
    );
    if (userDataHeader) {
      setValue(
        "1585472454126",
        userDataHeader.status === text.done ? "1585472544360" : "1585472556811"
      );
    }
  }, [searchSuccess, setValue]);

  useEffect(() => {
    const headerData = JSON.parse(localStorage.getItem("headerData") || "{}");
    const userDataHeader = JSON.parse(
      localStorage.getItem("userDataHeader") || "{}"
    );
    reset({
      "1585472454126":
        userDataHeader?.status === text.done
          ? "1585472544360"
          : userDataHeader?.status === text.notDone
          ? "1585472556811"
          : "",
      "4941": headerData?.["4941"],
      "4942": headerData?.["4942"],
    });
  }, [nationalCodeMutate, rfIdMutate]);

  const onSubmit = (data: IForm) => {
    const newDataInfo = {
      "6620": null,
      "4942": null,
      limit: limit,
      offset: offset,
    };
    if (data[4942] === "" && data[6620] === "") {
      searchMutate(newDataInfo);
      reset();
    } else if (data["4942"] !== "") {
      data[6620] = null;
      data.limit = limit;
      data.offset = offset;
      searchMutate(data);
    } else if (data["6620"] !== "") {
      data[4942] = null;
      data.limit = limit;
      data.offset = offset;
      searchMutate(data);
    } else {
      setPage(1);
      data.limit = limit;
      data.offset = offset;
      searchMutate(data);
      reset();
    }
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      {nationalCodeError && <Toastify id={2} getError={nationalCodeError} />}
      {searchError && <Toastify id={3} getError={searchError} />}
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
        <TextInput label={text.nationalCode} id="6620" {...register("6620")} />
        <TextInput
          label={text.firstName}
          id="firstName"
          {...register("4941")}
          disabled
        />
        <TextInput
          label={text.lastName}
          id="lastName"
          {...register("4942")}
          disabled
        />
        <RadioButton
          label={text.medicalStatus}
          id="1585472454126"
          options={serviceStatusOptions}
          {...register("1585472454126")}
        />
      </div>
<<<<<<< HEAD
      <RadioButton
        label={text.medicalStatus}
        questionContentStyles="!justify-start"
        options={serviceStatusOptions}
        id="1585472454126"
        {...register("1585472454126")}
      />
=======

>>>>>>> b461885e8221fb54d149f1d43194a2569b9fb719
      <Button
        fieldClassName="w-full"
        type="submit"
        buttonName={text.show}
        onClick={() => {
          setIsShow(true);
        }}
      />
      {isShow && (
        <Modal
          isOpen
          onClose={() => {
            setIsShow(false);
          }}
          className="w-2/3"
        >
          {searchSuccess ? (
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
                  {userTableData?.map((row, index) => (
                    <tr
                      key={index}
                      className={styles.tableRowBody}
                      onClick={() => {
                        nationalCodeMutate({ "6483": row["6483"] });
                        localStorage.setItem(
                          "userDataHeader",
                          JSON.stringify(row)
                        );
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
              <div className={styles.paginationContent}>
                <button
                  type="button"
                  className={
                    page === 1
                      ? `${styles.disabledButton}`
                      : `${styles.activeButton}`
                  }
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  {text.previousPage}
                </button>
                <p className={styles.pageTextContent}>Page {page}</p>
                <button
                  type="button"
                  className={
                    userTableData?.length < pageSize
                      ? `${styles.disabledButton}`
                      : `${styles.activeButton}`
                  }
                  onClick={() => setPage(page + 1)}
                  disabled={userTableData?.length < pageSize}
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
