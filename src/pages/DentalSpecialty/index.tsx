import { useState } from "react";

import Header from "components/header";
import { Button } from "components/partials";
import Toastify from "components/toastify";
import {
  Dental_Specialty_Get_By_Id_JobId,
  Dental_Specialty_Get_By_RfId_JobId,
  Dental_Specialty_Show_Header_Table_JobId,
  Dental_Specialty_Submit_JobId,
} from "constants/services";
import { DentalSpecialtyDto } from "dto/DentalSpecialty.dto";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation } from "@tanstack/react-query";

import ShowForm from "./Show";
import styles from "./styles.module.scss";
import SubmitForm from "./Submit";
import { text } from "./text";

export interface ITableData {
  radioGraphyType: string;
  radioGraphyLocation: string;
}

const DentalSpecialty = () => {
  // const methods = useForm<DentalSpecialtyDto>({
  //   mode: "all",
  //   resolver: classValidatorResolver(DentalSpecialtyDto),
  // });

  const {
    register,
    watch,
    setValue,
    // reset,
    handleSubmit,
    formState: { errors },
  } = useForm<DentalSpecialtyDto>({
    mode: "all",
    resolver: classValidatorResolver(DentalSpecialtyDto),
  });

  const [tableData, setTableData] = useState<ITableData[]>([]);
  const [render, setRender] = useState(false);
  const [formType, setFormType] = useState("");
  console.log(render);

  // const radioGraphyType: string | string[] = watch("1560343406066") || "";
  // const radioGraphyLocation: string | string[] = watch("1561376502549") || "";

  // const newData = {
  //   radioGraphyType,
  //   radioGraphyLocation,
  // };

  // const onAddDrug = () => {
  //   if (newData && Object.values(newData).every((value) => value !== "")) {
  //     setTableData((prevState) => [...prevState, newData] as ITableData[]);
  //   }
  // };

  const onDeleteData = (index: number) => {
    setTableData((prevState) => prevState.filter((_, i) => i !== index));
  };

  const onAccept = () => {
    const acceptedRadioGraphyType = tableData.map(
      (data) => data.radioGraphyType
    );
    const acceptedRadioGraphyLocation = tableData.map(
      (data) => data.radioGraphyLocation
    );
    setValue("1560343406066", acceptedRadioGraphyType);
    setValue("1561376502549", acceptedRadioGraphyLocation);
  };

  // useEffect(() => {
  //   const values = JSON.parse(`${localStorage.getItem("headerData")}`);
  //   if (values) {
  //     reset({
  //       "1526460205719": values["1526460205719"],
  //       "1543987214004": values["1543987214004"],
  //       "1544505062170": values["1544505062170"],
  //       "1544505340930": values["1544505340930"],
  //       "1560332366677": values["1560332366677"],
  //       "1560334536736": values["1560334536736"],
  //       "1560334844270": values["1560334844270"],
  //       "1560335191171": values["1560335191171"],
  //       "1560336345199": values["1560336345199"],
  //       "1560336506186": values["1560336506186"],
  //       "1560336519929": values["1560336519929"],
  //       "1560336528778": values["1560336528778"],
  //       "1560340258751": values["1560340258751"],
  //       "1560340269643": values["1560340269643"],
  //       "1560340282484": values["1560340282484"],
  //       "1560340291336": values["1560340291336"],
  //       "1560340395704": values["1560340395704"],
  //       "1560340408384": values["1560340408384"],
  //       "1560340431620": values["1560340431620"],
  //       "1560340452681": values["1560340452681"],
  //       "1560340621583": values["1560340621583"],
  //       "1560340633172": values["1560340633172"],
  //       "1560340646101": values["1560340646101"],
  //       "1560340656437": values["1560340656437"],
  //       "1560340756361": values["1560340756361"],
  //       "1560340767172": values["1560340767172"],
  //       "1560340778982": values["1560340778982"],
  //       "1560340788083": values["1560340788083"],
  //       "1560340864786": values["1560340864786"],
  //       "1560340875811": values["1560340875811"],
  //       "1560340889525": values["1560340889525"],
  //       "1560340899991": values["1560340899991"],
  //       "1560343214474": values["1560343214474"],
  //       "1560343406066": values["1560343406066"],
  //       "1560343507660": values["1560343507660"],
  //       "1560353589466": values["1560353589466"],
  //       "1561374976555": values["1561374976555"],
  //       "1561374992142": values["1561374992142"],
  //       "1561375001414": values["1561375001414"],
  //       "1561375009333": values["1561375009333"],
  //       "1561375064142": values["1561375064142"],
  //       "1561375092154": values["1561375092154"],
  //       "1561375104183": values["1561375104183"],
  //       "1561375190873": values["1561375190873"],
  //       "1561376248831": values["1561376248831"],
  //       "1561376502549": values["1561376502549"],
  //       "1578722735957": values["1578722735957"],
  //     });
  //   }
  //   // return values;
  // }, [render]);

  // Post data to server1
  const {
    mutate,
    isError: postError,
    // error: postErrorMessage,
    isSuccess,
  } = useMutation({
    mutationKey: ["postUserData", Dental_Specialty_Submit_JobId],
    mutationFn: (dataInfo: DentalSpecialtyDto) =>
      requestFunction({ jobId: Dental_Specialty_Submit_JobId, dataInfo }),
  });

  const onSubmit = (data: DentalSpecialtyDto) => {
    console.log("data", data);
    mutate(data);
  };

  return (
    <div className={styles.container}>
      <Header
        Get_ById_JobId={Dental_Specialty_Get_By_Id_JobId}
        Get_RfId_JobId={Dental_Specialty_Get_By_RfId_JobId}
        ShowJobId={Dental_Specialty_Show_Header_Table_JobId}
        setRender={setRender}
      />
      <div className="flex flex-row gap-5">
        <Button
          type="button"
          buttonName={text.submit}
          onClick={() => setFormType(text.submit)}
        />
        <Button
          type="button"
          buttonName={text.show}
          onClick={() => setFormType(text.show)}
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {postError && <Toastify id={7} getError={postError} />}
        {isSuccess && <Toastify id={19} isSuccess={isSuccess} />}
        {formType === text.show ? (
          <ShowForm
            register={register}
            watch={watch}
            onAccept={onAccept}
            onDeleteData={onDeleteData}
            tableData={tableData}
            errors={errors}
          />
        ) : formType === text.submit ? (
          <SubmitForm
            errors={errors}
            register={register}
            watch={watch}
            onAccept={onAccept}
            onDeleteData={onDeleteData}
            tableData={tableData}
          />
        ) : (
          ""
        )}
      </form>
    </div>
  );
};

export default DentalSpecialty;
