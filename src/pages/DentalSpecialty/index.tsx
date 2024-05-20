import { useState } from "react";

import Header from "components/header";
import { Button, CheckBox, RadioButton, TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import Table from "components/table";
import Toastify from "components/toastify";
import { DS_JobId, Get_By_Id_JobId, Header_JobId } from "constants/services";
import { DentalSpecialtyDto } from "dto/DentalSpecialty.dto";
import { HeaderDto } from "dto/HeaderDto.dto";
import {
  prosthesisStatus,
  radioGraphyOptions,
  radioNatural,
  radioOneToEight,
  radioStatus,
  radioYesOrNo,
  tableHeaderItem,
} from "models/DentalSpecialty";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

export interface ITableData {
  radioGraphyType: string;
  radioGraphyLocation: string;
}

const DentalSpecialty = () => {
  // Get Header data from server
  const {
    mutate: headerMutate,
    isPending: headerPending,
    isError: headerError,
  } = useMutation({
    mutationKey: ["postUserData", Header_JobId],
    mutationFn: (dataInfo: HeaderDto) =>
      requestFunction({ jobId: Header_JobId, dataInfo }),
  });

  const {
    mutate: submitMutate,
    isPending: submitPending,
    isError: submitError,
  } = useMutation({
    mutationKey: ["submitUserData", DS_JobId],
    mutationFn: (dataInfo: DentalSpecialtyDto) =>
      requestFunction({ jobId: DS_JobId, dataInfo }),
  });

  const { register, watch, handleSubmit, setValue } =
    useForm<DentalSpecialtyDto>({
      mode: "all",
      resolver: classValidatorResolver(DentalSpecialtyDto),
    });

  const onSubmit = (data: DentalSpecialtyDto) => {
    // console.log(data, "test");
    submitMutate(data);
  };

  const [tableData, setTableData] = useState<ITableData[]>([]);

  const radioGraphyType: string | string[] = watch("1560343406066") || "";
  const radioGraphyLocation: string | string[] = watch("1561376502549") || "";

  const newData = {
    radioGraphyType,
    radioGraphyLocation,
  };

  const onAddDrug = () => {
    if (newData && Object.values(newData).every((value) => value !== "")) {
      setTableData((prevState) => [...prevState, newData] as ITableData[]);
    }
  };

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

  // get data with nationalCode

  const { mutate: GetDataMutate } = useMutation({
    mutationKey: ["postTableData", Get_By_Id_JobId],
    mutationFn: (dataInfo: object) =>
      requestFunction({ jobId: Get_By_Id_JobId, dataInfo }),
  });

  return (
    <div className={styles.container}>
      <Header
        mutate={headerMutate}
        pending={headerPending}
        error={headerError}
        getDataUser={() => GetDataMutate}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        {submitError && <Toastify getError={submitError} />}
        <div className={styles.content}>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <div className="flex flex-col gap-2">
              <RadioButton
                label={text.q1}
                options={radioNatural}
                id="1543987214004"
                {...register("1543987214004")}
              />
              {watch("1543987214004") === "10361" && (
                <TextInput
                  label={text.q1_1}
                  id="1560334536736"
                  {...register("1560334536736")}
                />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <RadioButton
                label={text.q2}
                options={radioYesOrNo}
                id="1526460205719"
                {...register("1526460205719")}
              />
              {watch("1526460205719") === "10361" && (
                <TextInput
                  label={text.q2_1}
                  id="1560334844270"
                  {...register("1560334844270")}
                />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <RadioButton
                label={text.q3}
                options={radioNatural}
                id="1560332366677"
                {...register("1560332366677")}
              />
              {watch("1560332366677") === "10361" && (
                <TextInput
                  label={text.q3_1}
                  id="1560335191171"
                  {...register("1560335191171")}
                />
              )}
            </div>
            <RadioButton
              label={text.q4}
              options={radioYesOrNo}
              id="1560353589466"
              {...register("1560353589466")}
            />
          </div>
          <h2 className="font-bold">{text.q5h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560336506186"
              {...register("1560336506186")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560336345199"
              {...register("1560336345199")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560336528778"
              {...register("1560336528778")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560336519929"
              {...register("1560336519929")}
            />
          </div>
          <h2 className="font-bold">{text.q6h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560340269643"
              {...register("1560340269643")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560340258751"
              {...register("1560340258751")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560340291336"
              {...register("1560340291336")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560340282484"
              {...register("1560340282484")}
            />
          </div>
          <h2 className="font-bold">{text.q7h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560340408384"
              {...register("1560340408384")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560340395704"
              {...register("1560340395704")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560340452681"
              {...register("1560340452681")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560340431620"
              {...register("1560340431620")}
            />
          </div>
          <h2 className="font-bold">{text.q8h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560340633172"
              {...register("1560340633172")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560340621583"
              {...register("1560340621583")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560340656437"
              {...register("1560340656437")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560340646101"
              {...register("1560340646101")}
            />
          </div>
          <h2 className="font-bold">{text.q9h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560340767172"
              {...register("1560340767172")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560340756361"
              {...register("1560340756361")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560340788083"
              {...register("1560340788083")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560340778982"
              {...register("1560340778982")}
            />
          </div>
          <h2 className="font-bold">{text.q10h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1560340875811"
              {...register("1560340875811")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1560340864786"
              {...register("1560340864786")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1560340899991"
              {...register("1560340899991")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1560340889525"
              {...register("1560340889525")}
            />
          </div>
          <h2 className="font-bold">{text.q11h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1561374992142"
              {...register("1561374992142")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1561374976555"
              {...register("1561374976555")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1561375009333"
              {...register("1561375009333")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1561375001414"
              {...register("1561375001414")}
            />
          </div>
          <h2 className="font-bold">{text.q12h}</h2>
          <div className="gap-2 grid grid-cols-4 bg-white bg-opacity-80 p-2 rounded-lg">
            <CheckBox
              label={text.sq1}
              options={radioOneToEight}
              id="1561375064142"
              {...register("1561375064142")}
            />
            <CheckBox
              label={text.sq2}
              options={radioOneToEight}
              id="1561375092154"
              {...register("1561375092154")}
            />
            <CheckBox
              label={text.sq3}
              options={radioOneToEight}
              id="1561375104183"
              {...register("1561375104183")}
            />
            <CheckBox
              label={text.sq4}
              options={radioOneToEight}
              id="1561375190873"
              {...register("1561375190873")}
            />
          </div>
          <div className="gap-2 grid grid-cols-1 bg-white bg-opacity-80 p-2 rounded-lg">
            <RadioButton
              label={text.q13}
              options={prosthesisStatus}
              id="1544505062170"
              {...register("1544505062170")}
            />
            <RadioButton
              label={text.q14}
              options={prosthesisStatus}
              id="1544505340930"
              {...register("1544505340930")}
            />
          </div>
          <div className="gap-2 grid grid-cols-1 bg-white bg-opacity-80 p-2 rounded-lg">
            <RadioButton
              label={text.q15}
              options={radioGraphyOptions}
              id="1560343406066"
              {...register("1560343406066")}
            />
            <TextInput
              label={text.q16}
              id="1561376502549"
              {...register("1561376502549")}
            />
            <h2 className="font-bold text-sm">{text.q17}</h2>
            <Button buttonName={text.save} onClick={onAddDrug} />
            <Table
              tableHead={tableHeaderItem}
              tableData={tableData}
              onDelete={onDeleteData}
            />
            <Button buttonName={text.accept} onClick={onAccept} />
          </div>
          <div className="gap-2 grid grid-cols-1 bg-white bg-opacity-80 p-2 rounded-lg">
            <RadioButton
              label={text.q18}
              options={radioStatus}
              id="1560343214474"
              {...register("1560343214474")}
            />
            <RadioButton
              label={text.q19}
              options={radioYesOrNo}
              id="1578722735957"
              {...register("1578722735957")}
            />
            <Textarea
              label={text.q20}
              id="1560343507660"
              {...register("1560343507660")}
            />
          </div>
          <div className="flex justify-end">
            <Button
              type="submit"
              buttonName={text.submit}
              isLoading={submitPending}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default DentalSpecialty;
