import { DateInput } from "components/dateInput";
import { Button, TextInput } from "components/partials";
import Table from "components/table";
import Toastify from "components/toastify";
import { Dashboard_Show_Table_JobId } from "constants/services";
import { ReportsDashboardDto } from "dto/ReportsDashboardDto.dto";
import { tableDashboardItem } from "models/DentalSpecialty";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

const ReportsDashboard = () => {
  const {
    mutate: searchMutate,
    data: tableData,
    isPending: searchPending,
    isError: searchError,
  } = useMutation({
    mutationKey: ["searchUserData", Dashboard_Show_Table_JobId],
    mutationFn: (dataInfo: ReportsDashboardDto) =>
      requestFunction({ jobId: Dashboard_Show_Table_JobId, dataInfo }),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ReportsDashboardDto>({
    mode: "all",
    resolver: classValidatorResolver(ReportsDashboardDto),
  });

  const onSubmit = (data: ReportsDashboardDto) => {
    // console.log(data, "test");
    searchMutate(data);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {searchError && <Toastify id={6} getError={searchError} />}
        <div className={styles.content}>
          <DateInput
            label={text.fromDate}
            id="5143"
            isError={!!errors[5143]}
            control={control}
          />
          <DateInput
            label={text.toDate}
            id="5144"
            isError={!!errors[5144]}
            control={control}
          />
          <TextInput
            label={text.nationalCode}
            id="6018"
            isError={!!errors[6018]}
            {...register("6018")}
          />
          <Button
            type="submit"
            contentClassName={styles.submitButton}
            buttonName={text.search}
            isLoading={searchPending}
          />
        </div>
      </form>
      <Table tableHead={tableDashboardItem} tableData={tableData} />
    </div>
  );
};

export default ReportsDashboard;
