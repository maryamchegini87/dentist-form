import Header from "components/header";
import { Button, TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import Toastify from "components/toastify";
import { Header_JobId, OpgUploader_JobId } from "constants/services";
import { HeaderDto } from "dto/HeaderDto.dto";
import { OpgUploaderDto } from "dto/OpgUploaderDto.dto";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

const OpgUploader = () => {
  const {
    mutate: headerMutate,
    isPending: headerPending,
    isError: headerError,
  } = useMutation({
    mutationKey: ["getUserData", Header_JobId],
    mutationFn: (dataInfo: HeaderDto) =>
      requestFunction(Header_JobId, dataInfo),
  });

  const {
    mutate: uploadMutate,
    isPending: uploadPending,
    isError: uploadError,
  } = useMutation({
    mutationKey: ["submitUserData", OpgUploader_JobId],
    mutationFn: (dataInfo: OpgUploaderDto) =>
      requestFunction(OpgUploader_JobId, dataInfo),
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OpgUploaderDto>({
    mode: "all",
    resolver: classValidatorResolver(OpgUploaderDto),
  });

  // get data with nationalCode

  // const { mutate: GetDataMutate } = useMutation({
  //   mutationKey: ["postTableData", Get_By_Id_JobId],
  //   mutationFn: (dataInfo: object) =>
  //     requestFunction(Get_By_Id_JobId, dataInfo),
  // });

  const onSubmit = (data: OpgUploaderDto) => {
    // console.log(data, "test");
    uploadMutate(data);
  };

  return (
    <div className={styles.container}>
      <Header
        mutate={headerMutate}
        pending={headerPending}
        error={headerError}
        // getDataUser={() => GetDataMutate (dataInfo)}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        {uploadError && <Toastify getError={uploadError} />}
        <div className={styles.content}>
          <TextInput
            label={text.opgUpload}
            type="file"
            isError={!!errors[1578722574644]}
            id="1578722574644"
            {...register("1578722574644")}
            onChange={(e) => setValue("1578722574644", e.target.files)}
          />
          <Textarea
            label={text.description}
            isError={!!errors[1578722579550]}
            id="1578722579550"
            {...register("1578722579550")}
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              buttonName={text.submit}
              isLoading={uploadPending}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default OpgUploader;
