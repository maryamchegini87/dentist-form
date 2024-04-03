import { MouseEvent, useState } from "react";

import SmallChart from "components/chart/SmallChart";
import { Button, RadioButton } from "components/partials";
import Toastify from "components/toastify";
import { MentalHealthFormDto } from "dto/MentalHealthDto.dto";
import {
  radioFiveMentalHealth,
  radioTwoMentalHealth,
} from "models/MentalHealthForm";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import DomesticAbuseEduContent from "./assets/DomesticAbuseEduContent.pdf";
import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  register: UseFormRegister<MentalHealthFormDto>;
  watch: UseFormWatch<MentalHealthFormDto>;
  setValue: UseFormSetValue<MentalHealthFormDto>;
}

const FormTwo: React.FC<IProps> = ({ register, watch, setValue }) => {
  const [point, setPoint] = useState<number>(0);

  const calculateDomesticAbuseScore = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>
  ) => {
    e.preventDefault();

    const score: { [key: string]: number } = {
      "10428": 5,
      "10429": 4,
      "10430": 3,
      "10432": 2,
      "10431": 1,
    };

    const a = watch("10443");
    const b = watch("10444");
    const c = watch("10445");
    const d = watch("10446");

    if (!!a && !!b && !!c && !!d) {
      const domesticAbusePoint =
        (score[a] || 0) + (score[b] || 0) + (score[c] || 0) + (score[d] || 0);

      setPoint(domesticAbusePoint);
      setValue("10552", domesticAbusePoint);
    }

    return undefined;
  };

  const generalData = [
    { name: "level1", value: { min: 0, max: 5 }, color: "#008000" },
    { name: "level2", value: { min: 5.1, max: 10 }, color: "#ADD8E6" },
    { name: "level3", value: { min: 10.1, max: 15 }, color: "#FFFF00" },
    { name: "level4", value: { min: 15.1, max: 20 }, color: "#FF0000" },
  ];

  const userData = {
    name: "userDomesticAbusePoint",
    value: point,
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <p className={styles.description}>{text.description}</p>
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.form2Question1}
          options={radioFiveMentalHealth}
          {...register("10443")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.form2Question2}
          options={radioFiveMentalHealth}
          {...register("10444")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.form2Question3}
          options={radioFiveMentalHealth}
          {...register("10445")}
        />
        <RadioButton
          labelClassName="!text-xs !font-semibold !text-ownGray-600"
          label={text.form2Question4}
          options={radioFiveMentalHealth}
          {...register("10446")}
        />
      </div>
      <div className={styles.chartContentWrapper}>
        <div className={styles.chartContent}>
          <SmallChart
            generalData={generalData}
            userData={userData}
            valuesLength={20}
          />
          <Button
            type="button"
            buttonName={text.calculateDomesticAbuse}
            onClick={(e) => calculateDomesticAbuseScore(e)}
          />
        </div>
        {point >= 12 && (
          <Toastify TextWarning={text.formResultWarningContent} />
        )}

        {watch("10552") !== (undefined || null) && (
          <div className={styles.radioQuestion}>
            <RadioButton
              label={text.f2q7}
              id="F2Q7"
              options={radioTwoMentalHealth}
              {...register("10667")}
              educationalContent={
                <iframe
                  title="PDF Viewer"
                  width={700}
                  height={400}
                  src={DomesticAbuseEduContent}
                />
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FormTwo;
