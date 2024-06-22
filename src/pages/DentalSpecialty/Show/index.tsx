import React from "react";

import { Button, CheckBox, RadioButton, TextInput } from "components/partials";
import Textarea from "components/partials/Textarea";
import Table from "components/table";
import { DentalSpecialtyDto } from "dto/DentalSpecialty.dto";
import {
  prosthesisStatus,
  radioGraphyOptions,
  radioNatural,
  radioOneToEight,
  radioStatus,
  radioYesOrNo,
  tableHeaderItem,
} from "models/DentalSpecialty";
import { FieldErrors, UseFormRegister, UseFormWatch } from "react-hook-form";

import styles from "../styles.module.scss";
import { text } from "../text";

export interface ITableData {
  radioGraphyType: string;
  radioGraphyLocation: string;
}
interface IProps {
  register: UseFormRegister<DentalSpecialtyDto>;
  watch: UseFormWatch<DentalSpecialtyDto>;
  errors: FieldErrors<DentalSpecialtyDto>;
  tableData: ITableData[];
  onDeleteData: (index: number) => void;
  onAccept: () => void;
}

const ShowForm: React.FC<IProps> = ({
  watch,
  tableData,
  onDeleteData,
  onAccept,
}) => {
  const values = JSON.parse(`${localStorage.getItem("headerData")}`);
  return (
    <div className={styles.bigContent}>
      <div className={styles.firstContent}>
        <div className={styles.innerContent}>
          <RadioButton
            label={text.q1}
            options={radioNatural}
            id="1543987214004"
            value={values && values["1543987214004"]}
          />
          {watch("1543987214004") === "10361" && (
            <TextInput
              label={text.q1_1}
              id="1560334536736"
              value={values && values["1560334536736"]}
            />
          )}
        </div>
        <div className={styles.innerContent}>
          <RadioButton
            label={text.q2}
            options={radioYesOrNo}
            id="1526460205719"
            value={values && values["1526460205719"]}
          />
          {watch("1526460205719") === "10361" && (
            <TextInput
              label={text.q2_1}
              id="1560334844270"
              value={values && values["1560334844270"]}
            />
          )}
        </div>

        <div className={styles.innerContent}>
          <RadioButton
            label={text.q3}
            options={radioNatural}
            id="1560332366677"
            value={values && values["1560332366677"]}
          />
          {watch("1560332366677") === "10361" && (
            <TextInput
              label={text.q3_1}
              id="1560335191171"
              value={values && values["1560335191171"]}
            />
          )}
        </div>
        <RadioButton
          label={text.q4}
          options={radioYesOrNo}
          id="1560353589466"
          value={values && values["1560353589466"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q5h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560336506186"
          value={values && values["1560336506186"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560336345199"
          value={values && values["1560336345199"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560336528778"
          value={values && values["1560336528778"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560336519929"
          value={values && values["1560336519929"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q6h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560340269643"
          value={values && values["1560340269643"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560340258751"
          value={values && values["1560340258751"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560340291336"
          value={values && values["1560340291336"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560340282484"
          value={values && values["1560340282484"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q7h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560340408384"
          value={values && values["1560340408384"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560340395704"
          value={values && values["1560340395704"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560340452681"
          value={values && values["1560340452681"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560340431620"
          value={values && values["1560340431620"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q8h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560340633172"
          value={values && values["1560340633172"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560340621583"
          value={values && values["1560340621583"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560340656437"
          value={values && values["1560340656437"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560340646101"
          value={values && values["1560340646101"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q9h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560340767172"
          value={values && values["1560340767172"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560340756361"
          value={values && values["1560340756361"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560340788083"
          value={values && values["1560340788083"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560340778982"
          value={values && values["1560340778982"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q10h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1560340875811"
          value={values && values["1560340875811"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1560340864786"
          value={values && values["1560340864786"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1560340899991"
          value={values && values["1560340899991"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1560340889525"
          value={values && values["1560340889525"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q11h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1561374992142"
          value={values && values["1561374992142"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1561374976555"
          value={values && values["1561374976555"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1561375009333"
          value={values && values["1561375009333"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1561375001414"
          value={values && values["1561375001414"]}
        />
      </div>
      <h2 className={styles.titleContent}>{text.q12h}</h2>
      <div className={styles.secondContent}>
        <CheckBox
          label={text.sq1}
          options={radioOneToEight}
          id="1561375064142"
          value={values && values["1561375064142"]}
        />
        <CheckBox
          label={text.sq2}
          options={radioOneToEight}
          id="1561375092154"
          value={values && values["1561375092154"]}
        />
        <CheckBox
          label={text.sq3}
          options={radioOneToEight}
          id="1561375104183"
          value={values && values["1561375104183"]}
        />
        <CheckBox
          label={text.sq4}
          options={radioOneToEight}
          id="1561375190873"
          value={values && values["1561375190873"]}
        />
      </div>
      <div className={styles.thirdContent}>
        <RadioButton
          label={text.q13}
          options={prosthesisStatus}
          id="1544505062170"
          value={values && values["1544505062170"]}
        />
        <RadioButton
          label={text.q14}
          options={prosthesisStatus}
          id="1544505340930"
          value={values && values["1544505340930"]}
        />
      </div>
      <div className={styles.thirdContent}>
        <RadioButton
          label={text.q15}
          options={radioGraphyOptions}
          id="1560343406066"
          value={values && values["1560343406066"]}
        />
        <TextInput
          label={text.q16}
          id="1561376502549"
          value={values && values["1561376502549"]}
        />
        <h2 className="text-sm">{text.q17}</h2>
        {/* <Button
                type="button"
                buttonName={text.save}
                onClick={onAddDrug}
              /> */}
        <Table
          tableHead={tableHeaderItem}
          tableData={tableData}
          onDelete={onDeleteData}
        />
        <Button type="button" buttonName={text.accept} onClick={onAccept} />
      </div>
      <div className={styles.thirdContent}>
        <RadioButton
          label={text.q18}
          options={radioStatus}
          id="1560343214474"
          value={values && values["1560343214474"]}
        />
        <RadioButton
          label={text.q19}
          options={radioYesOrNo}
          id="1578722735957"
          value={values && values["1578722735957"]}
        />
        <Textarea
          label={text.q20}
          id="1560343507660"
          value={values && values["1560343507660"]}
        />
      </div>
    </div>
  );
};

export default ShowForm;
