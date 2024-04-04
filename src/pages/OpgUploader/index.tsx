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

  const onSubmit = (data: OpgUploaderDto) => {
    // console.log(data, "test");
    uploadMutate(data);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <Header
        mutate={headerMutate}
        pending={headerPending}
        error={headerError}
      />

      <form
        className="flex flex-col gap-2 p-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        {uploadError && <Toastify getError={uploadError} />}
        <div className="flex items-center gap-2">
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
        </div>
        <div className="flex justify-end">
          <Button
            type="submit"
            buttonName={text.submit}
            isLoading={uploadPending}
          />
        </div>
      </form>
    </div>
  );
};

export default OpgUploader;
