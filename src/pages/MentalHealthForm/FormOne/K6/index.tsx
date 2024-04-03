import { MouseEvent, useState } from "react";

import SmallChart from "components/chart/SmallChart";
import { Button, RadioButton } from "components/partials";
import Toastify from "components/toastify";
import { MentalHealthFormDto } from "dto/MentalHealthDto.dto";
import { radioFiveMentalHealth } from "models/MentalHealthForm";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  register: UseFormRegister<MentalHealthFormDto>;
  watch: UseFormWatch<MentalHealthFormDto>;
  setValue: UseFormSetValue<MentalHealthFormDto>;
}

const KSix: React.FC<IProps> = ({ register, watch, setValue }) => {
  const [point, setPoint] = useState<number>(0);

  const calculateMentalScore = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>
  ) => {
    e.preventDefault();

    const score: { [key: string]: number } = {
      "10428": 4,
      "10429": 3,
      "10430": 2,
      "10432": 1,
      "10431": 0,
    };

    const val1 = watch("10422");
    const val2 = watch("10423");
    const val3 = watch("10424");
    const val4 = watch("10425");
    const val5 = watch("10426");
    const val6 = watch("10427");

    if (!!val1 && !!val2 && !!val3 && !!val4 && !!val5 && !!val6) {
      const mentalPoint =
        (score[val1] || 0) +
        (score[val2] || 0) +
        (score[val3] || 0) +
        (score[val4] || 0) +
        (score[val5] || 0) +
        (score[val6] || 0);

      setPoint(mentalPoint);
      setValue("10435", mentalPoint);
    }

    return undefined;
  };

  const generalData = [
    { name: "level1", value: { min: 0, max: 6 }, color: "#008000" },
    { name: "level2", value: { min: 6.1, max: 12 }, color: "#ADD8E6" },
    { name: "level3", value: { min: 12.1, max: 18 }, color: "#FFFF00" },
    { name: "level4", value: { min: 18.1, max: 24 }, color: "#FF0000" },
  ];

  const userData = {
    name: "userMentalPoint",
    value: point,
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <p className={styles.description}>{text.description}</p>
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question1}
          options={radioFiveMentalHealth}
          {...register("10422")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question2}
          options={radioFiveMentalHealth}
          {...register("10423")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question3}
          options={radioFiveMentalHealth}
          {...register("10424")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question4}
          options={radioFiveMentalHealth}
          {...register("10425")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question5}
          options={radioFiveMentalHealth}
          {...register("10427")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.question6}
          options={radioFiveMentalHealth}
          {...register("10426")}
        />
      </div>
      <div className={styles.chartContent}>
        <SmallChart
          generalData={generalData}
          userData={userData}
          valuesLength={24}
        />
        <Button
          type="button"
          buttonName={text.FinalPsychologicalPoint}
          onClick={(e) => calculateMentalScore(e)}
        />
      </div>
      {point >= 10 && <Toastify TextWarning={text.formResultWarningContent} />}
    </div>
  );
};

export default KSix;
