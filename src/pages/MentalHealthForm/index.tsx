import { useEffect } from "react";

import { Button } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { MH_JobId_Get, MH_JobId_Post } from "constants/services";
import { MentalHealthFormDto } from "dto/MentalHealthDto.dto";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation, useQuery } from "@tanstack/react-query";

import FormOne from "./FormOne";
import FormTwo from "./FormTwo";
import styles from "./styles.module.scss";
import { text } from "./text";

const MentalHealthForm: React.FC = () => {
  const { register, watch, handleSubmit, reset, setValue } =
    useForm<MentalHealthFormDto>({
      mode: "all",
      resolver: classValidatorResolver(MentalHealthFormDto),
    });
  const {
    data: userData,
    isSuccess: successGet,
    isLoading,
    isError: getError,
  } = useQuery({
    queryKey: ["userData", MH_JobId_Get],
    queryFn: () => requestFunction(MH_JobId_Get),
  });

  const {
    mutate,
    isPending,
    isError: postError,
    error: postErrorMessage,
    isSuccess,
  } = useMutation({
    mutationKey: ["postUserData", MH_JobId_Post],
    mutationFn: (dataInfo: MentalHealthFormDto) =>
      requestFunction(MH_JobId_Post, dataInfo),
  });

  useEffect(() => {
    if (
      successGet &&
      userData &&
      !userData.error &&
      userData.data !== undefined
    ) {
      {
        const newData = userData.data;

        reset({
          "10422": newData[10422],
          "10423": newData[10423],
          "10424": newData[10424],
          "10425": newData[10425],
          "10426": newData[10426],
          "10427": newData[10427],
          "10435": newData[10435],
          "10437": newData[10437],
          "10438": newData[10438],
          "10440": newData[10440],
          "10441": newData[10441],
          "10443": newData[10443],
          "10444": newData[10444],
          "10445": newData[10445],
          "10446": newData[10446],
          "10552": newData[10552],
          "10667": newData[10667],
          "11892": newData[11892],
          "12504": newData[12504],
        });
      }
    }
  }, [userData, successGet, reset]);

  const onSubmit = async (data: MentalHealthFormDto) => {
    // console.log("Data to be submitted:", data);
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      {/* <h1 className={styles.header}>{text.mentalHealth}</h1> */}
      {/* <p className={styles.description}>{text.description}</p> */}
      {(isLoading || isPending) && <Spinner />}
      {getError && <Toastify getError={getError} />}
      {postError && <Toastify postError={postError} />}
      {postErrorMessage && (
        <p className="text-center text-ownRed-400">
          {postErrorMessage.message}
        </p>
      )}

      <FormOne register={register} watch={watch} setValue={setValue} />
      <FormTwo register={register} watch={watch} setValue={setValue} />

      <div className="md:flex md:justify-end md:items-end border-2 border-ownGray-200 bg-white bg-opacity-90 p-2 rounded-lg w-full">
        <Button
          buttonName={text.submit}
          type="submit"
          isLoading={isPending || isLoading}
        />
      </div>

      {isSuccess && <Toastify isSuccess={isSuccess} />}
    </form>
  );
};

export default MentalHealthForm;
