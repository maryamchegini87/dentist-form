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
  getDataUser?: (dataInfo: object) => void;
}

const Header: React.FC<IProps> = ({ mutate, pending, getDataUser }) => {
  const [page, setPage] = useState(1);
  const [isShow, setIsShow] = useState(false);
  const [dataHeader, setDataHeader] = useState([]);
  const { register, handleSubmit } = useForm<HeaderDto>({
    mode: "all",
    resolver: classValidatorResolver(HeaderDto),
  });

  // show listTable in modal
  const {
    data: userDataHeader,
    isLoading,
    isFetching,
    isError: getError,
    isSuccess: tableDataSuccess,
  } = useQuery({
    queryKey: ["getHeader", Show_Header_Table_JobId],
    queryFn: () => requestFunction(Show_Header_Table_JobId),
  });

  useEffect(() => {
    if (
      tableDataSuccess &&
      userDataHeader &&
      !userDataHeader.error &&
      userDataHeader.data !== (undefined || null)
    ) {
      {
        const newData = userDataHeader.data;
        console.log(newData);
        setDataHeader(newData);
      }
    }
  }, [dataHeader, tableDataSuccess]);

  const pageSize = +3;
  // const limit = pageSize;
  // const offset = pageSize * (page - 1);

  const onSubmit = (data: HeaderDto) => {
    mutate(data);
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      {getError && <Toastify getError={getError} />}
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
        <>
          <Modal isOpen onClose={() => setIsShow(false)} className="w-2/3">
            <div className="relative col-span-1 my-2 justify-center overflow-x-auto rounded-lg border-2 bg-white p-2">
              <table className="b-ownGray-200 mb-4 w-full min-w-max table-auto overflow-scroll border xs:flex-col md:flex-col">
                <thead className="rounded-lg bg-ownPurple-500 text-sm text-white">
                  <tr className="table-row">
                    <th
                      scope="col"
                      className="rounded-tr-lg border-2 border-white p-2"
                    >
                      {text.row}
                    </th>
                    <th className="border-2 border-white p-2">
                      {text.familyName}
                    </th>
                    <th className="border-2 border-white p-2">
                      {text.nationalCode}
                    </th>
                    <th className="border-2 border-white p-2">{text.gender}</th>
                    <th className="border-2 border-white p-2">
                      {text.dateBirthday}
                    </th>
                    <th className="border-2 border-white p-2">
                      {text.medicalStatus}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {dataHeader &&
                    dataHeader.map((data, index: number) => (
                      <tr
                        key={index}
                        className="text-center"
                        onClick={() => getDataUser()}
                      >
                        <td className="border-2 border-ownGray-200">
                          {index + 1}
                        </td>
                        <td className="border-2 border-ownGray-200">
                          {data[4941]}
                        </td>
                        <td className="border-2 border-ownGray-200">
                          {data[6620]}
                        </td>
                        <td className="border-2 border-ownGray-200">
                          {text.man}
                        </td>
                        <td className="border-2 border-ownGray-200">
                          {data[4944]}
                        </td>
                        <td className="border-2 border-ownGray-200">
                          {text.done}
                        </td>
                      </tr>
                    ))}

                  {isLoading && (
                    <>
                      <Spinner />
                    </>
                  )}
                </tbody>
              </table>

              <div className="flex items-center justify-end gap-2 text-center">
                <button
                  className="cursor-pointer rounded-xl bg-ownGray-200 p-2 text-sm font-semibold hover:bg-ownGray-300"
                  onClick={() => setPage((old) => Math.max(old - 1, 0))}
                  disabled={page === 1}
                >
                  {text.previousPage}
                </button>
                <p className="rounded-sm border-b-2 border-ownGray-500 bg-ownGray-100 px-3 py-1 text-sm font-bold">
                  {page}
                </p>
                <button
                  className="cursor-pointer rounded-xl bg-ownGray-200 p-2 text-sm font-semibold hover:bg-ownGray-300"
                  onClick={() => {
                    setPage((old) => old + 1);
                  }}
                  disabled={dataHeader.length < pageSize}
                >
                  {text.nextPage}
                </button>

                {isFetching ? <Spinner /> : null}
              </div>
            </div>
          </Modal>
        </>
      )}
    </form>
  );
};

export default Header;
