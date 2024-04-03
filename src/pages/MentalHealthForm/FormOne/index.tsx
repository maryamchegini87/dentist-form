import { CheckBox, RadioButton, TextInput } from "components/partials";
import Toastify from "components/toastify";
import { MentalHealthFormDto } from "dto/MentalHealthDto.dto";
import {
  mentalHealthProblems,
  radioTwoMentalHealth,
} from "models/MentalHealthForm";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import KSix from "./K6";
import styles from "./styles.module.scss";
import { text } from "./text";

interface IProps {
  register: UseFormRegister<MentalHealthFormDto>;
  watch: UseFormWatch<MentalHealthFormDto>;
  setValue: UseFormSetValue<MentalHealthFormDto>;
}

const FormOne: React.FC<IProps> = ({ register, watch, setValue }) => {
  const basedQuestion = watch("10437");
  return (
    <>
      <div className={styles.container}>
        {/* <p className={styles.description}>{text.description}</p> */}
        <div className={styles.contentLarge}>
          <CheckBox
            label={text.form1Question1}
            options={mentalHealthProblems}
            {...register("10437")}
          />

          {basedQuestion && basedQuestion.includes("10652") && (
            <TextInput
              id="form1Question13"
              label={text.form1Question13}
              {...register("10438")}
            />
          )}
        </div>
        {basedQuestion &&
          (basedQuestion.includes(`1514109071882`) ||
            basedQuestion.includes("1514109106067")) && (
            <div className={styles.contentSmall}>
              <RadioButton
                labelClassName="p-2"
                label={text.form1Question11}
                options={radioTwoMentalHealth}
                {...register("10441")}
              />
              <RadioButton
                label={text.form1Question12}
                options={radioTwoMentalHealth}
                {...register("10440")}
              />
            </div>
          )}
        <div className={styles.contentSmall}>
          <RadioButton
            label={text.form1Question2}
            options={radioTwoMentalHealth}
            {...register("11892")}
            guideContent={text.guideDescription}
          />
          {watch("11892") === "10361" && (
            <RadioButton
              label={text.form1Question21}
              options={radioTwoMentalHealth}
              {...register("12504")}
            />
          )}
        </div>
        {watch("11892") === "10361" && (
          <Toastify TextWarning={text.f1Q2WarningContent} />
        )}
      </div>
      {basedQuestion && (
        <>
          <h2 className={styles.header}>{text.testHeader}</h2>

          <KSix register={register} watch={watch} setValue={setValue} />
        </>
      )}
    </>
  );
};

export default FormOne;
