import Header from "components/header";
import { Button, TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import Toastify from "components/toastify";
import { Header_JobId } from "constants/services";
import { HeaderDto } from "dto/HeaderDto.dto";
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
    mutationKey: ["postUserData", Header_JobId],
    mutationFn: (dataInfo: HeaderDto) =>
      requestFunction(Header_JobId, dataInfo),
  });

  const {
    mutate: uploadMutate,
    isPending: uploadPending,
    isError: uploadError,
  } = useMutation({
    mutationKey: ["postUserData", Header_JobId],
    mutationFn: (dataInfo: HeaderDto) =>
      requestFunction(Header_JobId, dataInfo),
  });

  const { register, handleSubmit } = useForm<HeaderDto>({
    mode: "all",
    resolver: classValidatorResolver(HeaderDto),
  });

  const onSubmit = (data: HeaderDto) => {
    // console.log(data, "test");
    uploadMutate(data);
  };

  return (
    <div className="w-full">
      <Header
        mutate={headerMutate}
        pending={headerPending}
        error={headerError}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        {uploadError && <Toastify getError={uploadError} />}

        <TextInput
          label={text.opgUpload}
          type="file"
          id="1578722574644"
          {...register("1578722574644")}
        />
        <Textarea
          label={text.description}
          id="1578722579550"
          {...register("1578722579550")}
        />

        <Button
          type="submit"
          buttonName={text.submit}
          isLoading={uploadPending}
        />
      </form>
    </div>
  );
};

export default OpgUploader;
