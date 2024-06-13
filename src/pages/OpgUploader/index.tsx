import { ChangeEvent, useState } from "react";

import Header from "components/header";
import { Button, TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import Toastify from "components/toastify";
import {
  Opg_Upload_Get_By_Id_JobId,
  Opg_Upload_Get_By_RfId_JobId,
  Opg_Upload_Show_Header_Table_JobId,
  Opg_Upload_Submit_JobId,
} from "constants/services";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface ITableData {
  file_1578722574644: FileList | null; // Modified to accept FileList or null
  "1578722574644": string;
}

const OpgUploader = () => {
  const [render, setRender] = useState(false);
  const [fileInfo, setFileInfo] = useState<FileList | null>(null);
  console.log(render);
  const {
    // register,
    handleSubmit,
    // setValue,
    formState: { errors },
  } = useForm<ITableData>({
    mode: "all",
  });

  const values = JSON.parse(`${localStorage.getItem("headerData")}`);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setFileInfo(files);
  };

  const {
    mutate: submitMutate,
    isError: submitError,
    isSuccess: submitSuccess,
  } = useMutation({
    mutationKey: ["Submit Files", Opg_Upload_Submit_JobId],
    mutationFn: async (dataInfo: object) => {
      const response = await requestFunction({
        jobId: Opg_Upload_Submit_JobId,
        dataInfo,
      });
      console.log("response", response);
      return response.data;
    },
  });

  const onSubmit = (data: ITableData) => {
    try {
      data.file_1578722574644 = fileInfo;
      console.log("data", data);
      submitMutate(data);
      // console.log("data test subm", data);
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  return (
    <div className={styles.container}>
      <Header
        Get_ById_JobId={Opg_Upload_Get_By_Id_JobId}
        Get_RfId_JobId={Opg_Upload_Get_By_RfId_JobId}
        ShowJobId={Opg_Upload_Show_Header_Table_JobId}
        setRender={setRender}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        {submitError && <Toastify postError={submitError} id={2} />}
        {submitSuccess && <Toastify isSuccess={submitSuccess} id={3} />}

        <div className={styles.content}>
          <TextInput
            label={text.opgUpload}
            type="file"
            isError={!!errors[1578722574644]}
            id="1578722574644"
            // {...register("1578722574644", {
            //   required: true,
            // })}
            onChange={handleFileChange}
          />
          <Textarea
            label={text.description}
            id="1578722579550"
            value={values && values[1578722579550]}
            // {...register("1578722579550")}
          />
          <div className="flex justify-end">
            <Button type="submit" buttonName={text.submit} />
          </div>
        </div>
      </form>
    </div>
  );
};

export default OpgUploader;
