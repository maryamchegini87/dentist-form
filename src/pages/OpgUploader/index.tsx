import { useEffect, useState } from "react";

import Header from "components/header";
import { TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import {
  Opg_Upload_Get_By_Id_JobId,
  Opg_Upload_Get_By_RfId_JobId,
  Opg_Upload_Show_Header_Table_JobId,
} from "constants/services";
import { OpgUploaderDto } from "dto/OpgUploaderDto.dto";
import { useForm } from "react-hook-form";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import styles from "./styles.module.scss";
import { text } from "./text";

const OpgUploader = () => {
  const [render, setRender] = useState(false);

  const {
    register,
    // handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<OpgUploaderDto>({
    mode: "all",
    resolver: classValidatorResolver(OpgUploaderDto),
  });

  useEffect(() => {
    const values = JSON.parse(`${localStorage.getItem("headerData")}`);
    if (values) {
      reset({
        "1578722574644": values[1578722574644],
        "1578722579550": values[1578722579550],
      });
    }
  }, [render]);

  return (
    <div className={styles.container}>
      <Header
        Get_ById_JobId={Opg_Upload_Get_By_Id_JobId}
        Get_RfId_JobId={Opg_Upload_Get_By_RfId_JobId}
        ShowJobId={Opg_Upload_Show_Header_Table_JobId}
        setRender={setRender}
      />
      <form>
        {/* {uploadError && <Toastify id={8} getError={uploadError} />}  */}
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
          {/* <div className="flex justify-end">
            <Button
              type="submit"
              buttonName={text.submit}
              isLoading={uploadPending}
            />
          </div> */}
        </div>
      </form>
    </div>
  );
};

export default OpgUploader;
