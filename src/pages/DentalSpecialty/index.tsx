import {
  useEffect,
  useState,
} from 'react';

import Header from 'components/header';
import {
  Button,
  CheckBox,
  RadioButton,
  TextInput,
} from 'components/partials';
import Textarea from 'components/partials/Textarea';
import Table from 'components/table';
import Toastify from 'components/toastify';
import {
  Dental_Specialty_Get_By_Id_JobId,
  Dental_Specialty_Get_By_RfId_JobId,
  Dental_Specialty_Show_Header_Table_JobId,
  Dental_Specialty_Submit_JobId,
} from 'constants/services';
import { DentalSpecialtyDto } from 'dto/DentalSpecialty.dto';
import {
  prosthesisStatus,
  radioGraphyOptions,
  radioNatural,
  radioOneToEight,
  radioStatus,
  radioYesOrNo,
  tableHeaderItem,
} from 'models/DentalSpecialty';
import {
  FormProvider,
  useForm,
} from 'react-hook-form';
import { requestFunction } from 'services/functions';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { useMutation } from '@tanstack/react-query';

import styles from './styles.module.scss';
import { text } from './text';

export interface ITableData {
  radioGraphyType: string;
  radioGraphyLocation: string;
}

const DentalSpecialty = () => {
  const methods = useForm<DentalSpecialtyDto>({
    mode: "all",
    resolver: classValidatorResolver(DentalSpecialtyDto),
  });
  const {
    register,
    watch,
    setValue,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<DentalSpecialtyDto>({
    mode: "all",
    resolver: classValidatorResolver(DentalSpecialtyDto),
  });

  const [tableData, setTableData] = useState<ITableData[]>([]);
  const [render, setRender] = useState(false);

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

  useEffect(() => {
    const values = JSON.parse(`${localStorage.getItem("headerData")}`);
    if (values) {
      reset({
        "1526460205719": values["1526460205719"],
        "1543987214004": values["1543987214004"],
        "1544505062170": values["1544505062170"],
        "1544505340930": values["1544505340930"],
        "1560332366677": values["1560332366677"],
        "1560334536736": values["1560334536736"],
        "1560334844270": values["1560334844270"],
        "1560335191171": values["1560335191171"],
        "1560336345199": values["1560336345199"],
        "1560336506186": values["1560336506186"],
        "1560336519929": values["1560336519929"],
        "1560336528778": values["1560336528778"],
        "1560340258751": values["1560340258751"],
        "1560340269643": values["1560340269643"],
        "1560340282484": values["1560340282484"],
        "1560340291336": values["1560340291336"],
        "1560340395704": values["1560340395704"],
        "1560340408384": values["1560340408384"],
        "1560340431620": values["1560340431620"],
        "1560340452681": values["1560340452681"],
        "1560340621583": values["1560340621583"],
        "1560340633172": values["1560340633172"],
        "1560340646101": values["1560340646101"],
        "1560340656437": values["1560340656437"],
        "1560340756361": values["1560340756361"],
        "1560340767172": values["1560340767172"],
        "1560340778982": values["1560340778982"],
        "1560340788083": values["1560340788083"],
        "1560340864786": values["1560340864786"],
        "1560340875811": values["1560340875811"],
        "1560340889525": values["1560340889525"],
        "1560340899991": values["1560340899991"],
        "1560343214474": values["1560343214474"],
        "1560343406066": values["1560343406066"],
        "1560343507660": values["1560343507660"],
        "1560353589466": values["1560353589466"],
        "1561374976555": values["1561374976555"],
        "1561374992142": values["1561374992142"],
        "1561375001414": values["1561375001414"],
        "1561375009333": values["1561375009333"],
        "1561375064142": values["1561375064142"],
        "1561375092154": values["1561375092154"],
        "1561375104183": values["1561375104183"],
        "1561375190873": values["1561375190873"],
        "1561376248831": values["1561376248831"],
        "1561376502549": values["1561376502549"],
        "1578722735957": values["1578722735957"],
      });
    }
    // return values;
  }, [render]);

  const values = JSON.parse(`${localStorage.getItem("headerData")}`);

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
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {postError && <Toastify id={7} getError={postError} />}
          {isSuccess && <Toastify id={19} isSuccess={isSuccess} />}

          <div className={styles.bigContent}>
            <div className={styles.firstContent}>
              <div className={styles.innerContent}>
                <RadioButton
                  label={text.q1}
                  options={radioNatural}
                  id="1543987214004"
                  isError={!!errors["1543987214004"]}
                  {...register("1543987214004")}
                />
                {watch("1543987214004") === "10361" && (
                  <TextInput
                    label={text.q1_1}
                    id="1560334536736"
                    isError={!!errors["1560334536736"]}
                    {...register("1560334536736")}
                  />
                )}
              </div>
              <div className={styles.innerContent}>
                <RadioButton
                  label={text.q2}
                  options={radioYesOrNo}
                  id="1526460205719"
                  isError={!!errors["1526460205719"]}
                  {...register("1526460205719")}
                />
                {watch("1526460205719") === "10361" && (
                  <TextInput
                    label={text.q2_1}
                    id="1560334844270"
                    isError={!!errors["1560334844270"]}
                    {...register("1560334844270")}
                  />
                )}
              </div>

              <div className={styles.innerContent}>
                <RadioButton
                  label={text.q3}
                  options={radioNatural}
                  id="1560332366677"
                  isError={!!errors["1560332366677"]}
                  {...register("1560332366677")}
                />
                {watch("1560332366677") === "10361" && (
                  <TextInput
                    label={text.q3_1}
                    id="1560335191171"
                    isError={!!errors["1560335191171"]}
                    {...register("1560335191171")}
                  />
                )}
              </div>
              <RadioButton
                label={text.q4}
                options={radioYesOrNo}
                id="1560353589466"
                isError={!!errors["1560353589466"]}
                {...register("1560353589466")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q5h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560336506186"
                isError={!!errors["1560336506186"]}
                value={values && values["1560336506186"]}
                {...register("1560336506186")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560336345199"
                isError={!!errors["1560336345199"]}
                value={values && values["1560336345199"]}
                {...register("1560336345199")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560336528778"
                isError={!!errors["1560336528778"]}
                value={values && values["1560336528778"]}
                {...register("1560336528778")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560336519929"
                isError={!!errors["1560336519929"]}
                value={values && values["1560336519929"]}
                {...register("1560336519929")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q6h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560340269643"
                isError={!!errors["1560340269643"]}
                value={values && values["1560340269643"]}
                {...register("1560340269643")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560340258751"
                isError={!!errors["1560340258751"]}
                value={values && values["1560340258751"]}
                {...register("1560340258751")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560340291336"
                isError={!!errors["1560340291336"]}
                value={values && values["1560340291336"]}
                {...register("1560340291336")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560340282484"
                isError={!!errors["1560340282484"]}
                value={values && values["1560340282484"]}
                {...register("1560340282484")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q7h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560340408384"
                isError={!!errors["1560340408384"]}
                value={values && values["1560340408384"]}
                {...register("1560340408384")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560340395704"
                isError={!!errors["1560340395704"]}
                value={values && values["1560340395704"]}
                {...register("1560340395704")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560340452681"
                isError={!!errors["1560340452681"]}
                value={values && values["1560340452681"]}
                {...register("1560340452681")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560340431620"
                isError={!!errors["1560340431620"]}
                value={values && values["1560340431620"]}
                {...register("1560340431620")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q8h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560340633172"
                isError={!!errors["1560340633172"]}
                value={values && values["1560340633172"]}
                {...register("1560340633172")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560340621583"
                isError={!!errors["1560340621583"]}
                value={values && values["1560340621583"]}
                {...register("1560340621583")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560340656437"
                isError={!!errors["1560340656437"]}
                value={values && values["1560340656437"]}
                {...register("1560340656437")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560340646101"
                isError={!!errors["1560340646101"]}
                value={values && values["1560340646101"]}
                {...register("1560340646101")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q9h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560340767172"
                isError={!!errors["1560340767172"]}
                value={values && values["1560340767172"]}
                {...register("1560340767172")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560340756361"
                isError={!!errors["1560340756361"]}
                value={values && values["1560340756361"]}
                {...register("1560340756361")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560340788083"
                isError={!!errors["1560340788083"]}
                value={values && values["1560340788083"]}
                {...register("1560340788083")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560340778982"
                isError={!!errors["1560340778982"]}
                value={values && values["1560340778982"]}
                {...register("1560340778982")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q10h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1560340875811"
                isError={!!errors["1560340875811"]}
                value={values && values["1560340875811"]}
                {...register("1560340875811")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1560340864786"
                isError={!!errors["1560340864786"]}
                value={values && values["1560340864786"]}
                {...register("1560340864786")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1560340899991"
                isError={!!errors["1560340899991"]}
                value={values && values["1560340899991"]}
                {...register("1560340899991")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1560340889525"
                isError={!!errors["1560340889525"]}
                value={values && values["1560340889525"]}
                {...register("1560340889525")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q11h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1561374992142"
                isError={!!errors["1561374992142"]}
                value={values && values["1561374992142"]}
                {...register("1561374992142")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1561374976555"
                isError={!!errors["1561374976555"]}
                value={values && values["1561374976555"]}
                {...register("1561374976555")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1561375009333"
                isError={!!errors["1561375009333"]}
                value={values && values["1561375009333"]}
                {...register("1561375009333")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1561375001414"
                isError={!!errors["1561375001414"]}
                value={values && values["1561375001414"]}
                {...register("1561375001414")}
              />
            </div>
            <h2 className={styles.titleContent}>{text.q12h}</h2>
            <div className={styles.secondContent}>
              <CheckBox
                label={text.sq1}
                options={radioOneToEight}
                id="1561375064142"
                isError={!!errors["1561375064142"]}
                value={values && values["1561375064142"]}
                {...register("1561375064142")}
              />
              <CheckBox
                label={text.sq2}
                options={radioOneToEight}
                id="1561375092154"
                isError={!!errors["1561375092154"]}
                value={values && values["1561375092154"]}
                {...register("1561375092154")}
              />
              <CheckBox
                label={text.sq3}
                options={radioOneToEight}
                id="1561375104183"
                isError={!!errors["1561375104183"]}
                value={values && values["1561375104183"]}
                {...register("1561375104183")}
              />
              <CheckBox
                label={text.sq4}
                options={radioOneToEight}
                id="1561375190873"
                isError={!!errors["1561375190873"]}
                value={values && values["1561375190873"]}
                {...register("1561375190873")}
              />
            </div>
            <div className={styles.thirdContent}>
              <RadioButton
                label={text.q13}
                options={prosthesisStatus}
                id="1544505062170"
                isError={!!errors["1544505062170"]}
                {...register("1544505062170")}
              />
              <RadioButton
                label={text.q14}
                options={prosthesisStatus}
                id="1544505340930"
                isError={!!errors["1544505340930"]}
                {...register("1544505340930")}
              />
            </div>
            <div className={styles.thirdContent}>
              <RadioButton
                label={text.q15}
                options={radioGraphyOptions}
                id="1560343406066"
                isError={!!errors["1560343406066"]}
                {...register("1560343406066")}
              />
              <TextInput
                label={text.q16}
                id="1561376502549"
                isError={!!errors["1561376502549"]}
                {...register("1561376502549")}
              />
              <h2 className="text-sm">{text.q17}</h2>
              {/* <Button
                type="button"
                buttonName={text.save}
                onClick={onAddDrug}
              /> */}
              <Table
                tableHead={tableHeaderItem}
                tableData={tableData}
                onDelete={onDeleteData}
              />
              <Button
                type="button"
                buttonName={text.accept}
                onClick={onAccept}
              />
            </div>
            <div className={styles.thirdContent}>
              <RadioButton
                label={text.q18}
                options={radioStatus}
                id="1560343214474"
                isError={!!errors["1560343214474"]}
                {...register("1560343214474")}
              />
              <RadioButton
                label={text.q19}
                options={radioYesOrNo}
                id="1578722735957"
                isError={!!errors["1578722735957"]}
                {...register("1578722735957")}
              />
              <Textarea
                label={text.q20}
                id="1560343507660"
                isError={!!errors["1560343507660"]}
                {...register("1560343507660")}
              />
            </div>
            <div className="flex justify-center">
              <Button type="submit" buttonName={text.submit} />
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default DentalSpecialty;
