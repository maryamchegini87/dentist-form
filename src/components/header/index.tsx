import { Button, RadioButton, TextInput } from "components/partials";
import Toastify from "components/toastify";
import { HeaderDto } from "dto/HeaderDto.dto";
import { serviceStatusOptions } from "models/Header";
import { useForm } from "react-hook-form";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { UseMutateFunction } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  mutate: UseMutateFunction<unknown, Error, HeaderDto, unknown>;
  pending: boolean;
  error: boolean;
}

const Header: React.FC<IProps> = ({ mutate, pending, error }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HeaderDto>({
    mode: "all",
    resolver: classValidatorResolver(HeaderDto),
  });

  const onSubmit = (data: HeaderDto) => {
    // console.log(data, "test");
    mutate(data);
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      {error && <Toastify getError={error} />}
      <div className={styles.content}>
        <TextInput
          label={text.rfId}
          isError={!!errors[6365]}
          id="6365"
          {...register("6365")}
        />
        <TextInput
          label={text.familyName}
          isError={!!errors[4942]}
          id="4942"
          {...register("4942")}
        />
        <TextInput
          label={text.nationalCode}
          isError={!!errors[6018]}
          id="6018"
          {...register("6018")}
        />
      </div>
      <RadioButton
        label={text.serviceStatus}
        options={serviceStatusOptions}
        id="1585472454126"
        {...register("1585472454126")}
      />
      <Button
        fieldClassName="w-full"
        type="submit"
        buttonName={text.show}
        isLoading={pending}
      />
    </form>
  );
};

export default Header;
