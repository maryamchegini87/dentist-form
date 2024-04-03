import { useEffect } from "react";

import { Button, RadioButton, TextInput } from "components/partials";
import Spinner from "components/spinner";
import Toastify from "components/toastify";
import { SCL_JobId_Get, SCL_JobId_Post } from "constants/services";
import { SCL90Dto } from "dto/SCL90Dto.dto";
import { radioFiveSCL } from "models/SCL90";
import { useForm } from "react-hook-form";
import { requestFunction } from "services/functions";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useMutation, useQuery } from "@tanstack/react-query";

import styles from "./styles.module.scss";
import { text } from "./text";

const Scl90: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<SCL90Dto>({
    mode: "all",
    resolver: classValidatorResolver(SCL90Dto),
  });
  const {
    data: userData,
    isSuccess: successGet,
    isLoading,
    isError: getError,
  } = useQuery({
    queryKey: ["userData", SCL_JobId_Get],
    queryFn: () => requestFunction(SCL_JobId_Get),
  });

  const {
    mutate,
    isPending,
    isError: postError,
    error: postErrorMessage,
    isSuccess,
  } = useMutation({
    mutationKey: ["postUserData", SCL_JobId_Post],
    mutationFn: (dataInfo: SCL90Dto) =>
      requestFunction(SCL_JobId_Post, dataInfo),
  });

  useEffect(() => {
    if (
      successGet &&
      userData &&
      !userData.error &&
      userData.data !== undefined
    ) {
      {
        const newData = userData.data;

        reset({
          "1542088738138": newData[1542088738138],
          "1542088766717": newData[1542088766717],
          "1542088907465": newData[1542088907465],
          "1542088992177": newData[1542088992177],
          "1542089009658": newData[1542089009658],
          "1542089032946": newData[1542089032946],
          "1542089566269": newData[1542089566269],
          "1542093311667": newData[1542093311667],
          "1542093328453": newData[1542093328453],
          "1542093342531": newData[1542093342531],
          "1542093378102": newData[1542093378102],
          "1542093401783": newData[1542093401783],
          "1542093423544": newData[1542093423544],
          "1542093440993": newData[1542093440993],
          "1542093456082": newData[1542093456082],
          "1542093502491": newData[1542093502491],
          "1542093516306": newData[1542093516306],
          "1542093532294": newData[1542093532294],
          "1542093546859": newData[1542093546859],
          "1542093561380": newData[1542093561380],
          "1542093576705": newData[1542093576705],
          "1542093591069": newData[1542093591069],
          "1542093609000": newData[1542093609000],
          "1542093778054": newData[1542093778054],
          "1542093628928": newData[1542093628928],
          "1542093643327": newData[1542093643327],
          "1542093657872": newData[1542093657872],
          "1542093682636": newData[1542093682636],
          "1542093698336": newData[1542093698336],
          "1542093712697": newData[1542093712697],
          "1542093957392": newData[1542093957392],
          "1542093998704": newData[1542093998704],
          "1542094017223": newData[1542094017223],
          "1542094034762": newData[1542094034762],
          "1542094052476": newData[1542094052476],
          "1542094087205": newData[1542094087205],
          "1542094109104": newData[1542094109104],
          "1542094123239": newData[1542094123239],
          "1542094147929": newData[1542094147929],
          "1542094163111": newData[1542094163111],
          "1542094178111": newData[1542094178111],
          "1542094265508": newData[1542094265508],
          "1542094286036": newData[1542094286036],
          "1542094332444": newData[1542094332444],
          "1542094360814": newData[1542094360814],
          "1542094401438": newData[1542094401438],
          "1542094421840": newData[1542094421840],
          "1542094483763": newData[1542094483763],
          "1542096430613": newData[1542096430613],
          "1542096478838": newData[1542096478838],
          "1542096498847": newData[1542096498847],
          "1542096523732": newData[1542096523732],
          "1542096641232": newData[1542096641232],
          "1542096660207": newData[1542096660207],
          "1542096680240": newData[1542096680240],
          "1542096698490": newData[1542096698490],
          "1542096725319": newData[1542096725319],
          "1542096739361": newData[1542096739361],
          "1542096751946": newData[1542096751946],
          "1542096768235": newData[1542096768235],
          "1542096783139": newData[1542096783139],
          "1542096799508": newData[1542096799508],
          "1542096812299": newData[1542096812299],
          "1542097336606": newData[1542097336606],
          "1542097352991": newData[1542097352991],
          "1542097375218": newData[1542097375218],
          "1542097390208": newData[1542097390208],
          "1542097406000": newData[1542097406000],
          "1542097417753": newData[1542097417753],
          "1542097437601": newData[1542097437601],
          "1542097452595": newData[1542097452595],
          "1542097470834": newData[1542097470834],
          "1542097494356": newData[1542097494356],
          "1542097508074": newData[1542097508074],
          "1542097523912": newData[1542097523912],
          "1542097535860": newData[1542097535860],
          "1542097554284": newData[1542097554284],
          "1542097569050": newData[1542097569050],
          "1542097581693": newData[1542097581693],
          "1542097596653": newData[1542097596653],
          "1542097609047": newData[1542097609047],
          "1542097622135": newData[1542097622135],
          "1542097638288": newData[1542097638288],
          "1542097655058": newData[1542097655058],
          "1542097670714": newData[1542097670714],
          "1542097687442": newData[1542097687442],
          "1542097699761": newData[1542097699761],
          "1542097715547": newData[1542097715547],
          "1542097730324": newData[1542097730324],
          "1560613578933": newData[1560613578933],
        });
      }
    }
  }, [userData, successGet, reset]);

  const onSubmit = async (data: SCL90Dto) => {
    // console.log("Data to be submitted:", data);
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      <h1 className={styles.header}>{text.mentalHealth}</h1>
      {(isLoading || isPending) && <Spinner />}
      {getError && <Toastify getError={getError} />}
      {postError && <Toastify postError={postError} />}
      {postErrorMessage && (
        <p className="text-center text-ownRed-400">
          {postErrorMessage.message}
        </p>
      )}

      <RadioButton
        label={text.sCLQ1}
        options={radioFiveSCL}
        {...register("1542088738138")}
      />
      <RadioButton
        label={text.sCLQ2}
        options={radioFiveSCL}
        {...register("1542088766717")}
      />
      <RadioButton
        label={text.sCLQ3}
        options={radioFiveSCL}
        {...register("1542088907465")}
      />
      <RadioButton
        label={text.sCLQ4}
        options={radioFiveSCL}
        {...register("1542088992177")}
      />
      <RadioButton
        label={text.sCLQ5}
        options={radioFiveSCL}
        {...register("1542089009658")}
      />
      <RadioButton
        label={text.sCLQ6}
        options={radioFiveSCL}
        {...register("1542089032946")}
      />
      <RadioButton
        label={text.sCLQ7}
        options={radioFiveSCL}
        {...register("1542089566269")}
      />
      <RadioButton
        label={text.sCLQ8}
        options={radioFiveSCL}
        {...register("1542093311667")}
      />
      <RadioButton
        label={text.sCLQ9}
        options={radioFiveSCL}
        {...register("1542093328453")}
      />
      <RadioButton
        label={text.sCLQ10}
        options={radioFiveSCL}
        {...register("1542093342531")}
      />
      <RadioButton
        label={text.sCLQ11}
        options={radioFiveSCL}
        {...register("1542093378102")}
      />
      <RadioButton
        label={text.sCLQ12}
        options={radioFiveSCL}
        {...register("1542093401783")}
      />
      <RadioButton
        label={text.sCLQ13}
        options={radioFiveSCL}
        {...register("1542093423544")}
      />
      <RadioButton
        label={text.sCLQ14}
        options={radioFiveSCL}
        {...register("1542093440993")}
      />
      <RadioButton
        label={text.sCLQ15}
        options={radioFiveSCL}
        {...register("1542093456082")}
      />
      <RadioButton
        label={text.sCLQ16}
        options={radioFiveSCL}
        {...register("1542093502491")}
      />
      <RadioButton
        label={text.sCLQ17}
        options={radioFiveSCL}
        {...register("1542093516306")}
      />
      <RadioButton
        label={text.sCLQ18}
        options={radioFiveSCL}
        {...register("1542093532294")}
      />
      <RadioButton
        label={text.sCLQ19}
        options={radioFiveSCL}
        {...register("1542093546859")}
      />
      <RadioButton
        label={text.sCLQ20}
        options={radioFiveSCL}
        {...register("1542093561380")}
      />
      <RadioButton
        label={text.sCLQ21}
        options={radioFiveSCL}
        {...register("1542093576705")}
      />
      <RadioButton
        label={text.sCLQ22}
        options={radioFiveSCL}
        {...register("1542093591069")}
      />
      <RadioButton
        label={text.sCLQ23}
        options={radioFiveSCL}
        {...register("1542093609000")}
      />
      <RadioButton
        label={text.sCLQ24}
        options={radioFiveSCL}
        {...register("1542093778054")}
      />
      <RadioButton
        label={text.sCLQ25}
        options={radioFiveSCL}
        {...register("1542093628928")}
      />
      <RadioButton
        label={text.sCLQ26}
        options={radioFiveSCL}
        {...register("1542093643327")}
      />
      <RadioButton
        label={text.sCLQ27}
        options={radioFiveSCL}
        {...register("1542093657872")}
      />
      <RadioButton
        label={text.sCLQ28}
        options={radioFiveSCL}
        {...register("1542093682636")}
      />
      <RadioButton
        label={text.sCLQ29}
        options={radioFiveSCL}
        {...register("1542093698336")}
      />
      <RadioButton
        label={text.sCLQ30}
        options={radioFiveSCL}
        {...register("1542093712697")}
      />
      <RadioButton
        label={text.sCLQ31}
        options={radioFiveSCL}
        {...register("1542093957392")}
      />
      <RadioButton
        label={text.sCLQ32}
        options={radioFiveSCL}
        {...register("1542093998704")}
      />
      <RadioButton
        label={text.sCLQ33}
        options={radioFiveSCL}
        {...register("1542094017223")}
      />
      <RadioButton
        label={text.sCLQ34}
        options={radioFiveSCL}
        {...register("1542094034762")}
      />
      <RadioButton
        label={text.sCLQ35}
        options={radioFiveSCL}
        {...register("1542094052476")}
      />
      <RadioButton
        label={text.sCLQ36}
        options={radioFiveSCL}
        {...register("1542094087205")}
      />
      <RadioButton
        label={text.sCLQ37}
        options={radioFiveSCL}
        {...register("1542094109104")}
      />
      <RadioButton
        label={text.sCLQ38}
        options={radioFiveSCL}
        {...register("1542094123239")}
      />
      <RadioButton
        label={text.sCLQ39}
        options={radioFiveSCL}
        {...register("1542094147929")}
      />
      <RadioButton
        label={text.sCLQ40}
        options={radioFiveSCL}
        {...register("1542094163111")}
      />
      <RadioButton
        label={text.sCLQ41}
        options={radioFiveSCL}
        {...register("1542094178111")}
      />
      <RadioButton
        label={text.sCLQ42}
        options={radioFiveSCL}
        {...register("1542094265508")}
      />
      <RadioButton
        label={text.sCLQ43}
        options={radioFiveSCL}
        {...register("1542094286036")}
      />
      <RadioButton
        label={text.sCLQ44}
        options={radioFiveSCL}
        {...register("1542094332444")}
      />
      <RadioButton
        label={text.sCLQ45}
        options={radioFiveSCL}
        {...register("1542094360814")}
      />
      <RadioButton
        label={text.sCLQ46}
        options={radioFiveSCL}
        {...register("1542094401438")}
      />
      <RadioButton
        label={text.sCLQ47}
        options={radioFiveSCL}
        {...register("1542094421840")}
      />
      <RadioButton
        label={text.sCLQ48}
        options={radioFiveSCL}
        {...register("1542094483763")}
      />
      <RadioButton
        label={text.sCLQ49}
        options={radioFiveSCL}
        {...register("1542096430613")}
      />
      <RadioButton
        label={text.sCLQ50}
        options={radioFiveSCL}
        {...register("1542096478838")}
      />
      <RadioButton
        label={text.sCLQ51}
        options={radioFiveSCL}
        {...register("1542096498847")}
      />
      <RadioButton
        label={text.sCLQ52}
        options={radioFiveSCL}
        {...register("1542096523732")}
      />
      <RadioButton
        label={text.sCLQ53}
        options={radioFiveSCL}
        {...register("1542096641232")}
      />
      <RadioButton
        label={text.sCLQ54}
        options={radioFiveSCL}
        {...register("1542096660207")}
      />
      <RadioButton
        label={text.sCLQ55}
        options={radioFiveSCL}
        {...register("1542096680240")}
      />
      <RadioButton
        label={text.sCLQ56}
        options={radioFiveSCL}
        {...register("1542096698490")}
      />
      <RadioButton
        label={text.sCLQ57}
        options={radioFiveSCL}
        {...register("1542096713019")}
      />
      <RadioButton
        label={text.sCLQ58}
        options={radioFiveSCL}
        {...register("1542096725319")}
      />
      <RadioButton
        label={text.sCLQ59}
        options={radioFiveSCL}
        {...register("1542096739361")}
      />
      <RadioButton
        label={text.sCLQ60}
        options={radioFiveSCL}
        {...register("1542096751946")}
      />
      <RadioButton
        label={text.sCLQ61}
        options={radioFiveSCL}
        {...register("1542096768235")}
      />
      <RadioButton
        label={text.sCLQ62}
        options={radioFiveSCL}
        {...register("1542096783139")}
      />
      <RadioButton
        label={text.sCLQ63}
        options={radioFiveSCL}
        {...register("1542096799508")}
      />
      <RadioButton
        label={text.sCLQ64}
        options={radioFiveSCL}
        {...register("1542096812299")}
      />
      <RadioButton
        label={text.sCLQ65}
        options={radioFiveSCL}
        {...register("1542097336606")}
      />
      <RadioButton
        label={text.sCLQ66}
        options={radioFiveSCL}
        {...register("1542097352991")}
      />
      <RadioButton
        label={text.sCLQ67}
        options={radioFiveSCL}
        {...register("1542097375218")}
      />
      <RadioButton
        label={text.sCLQ68}
        options={radioFiveSCL}
        {...register("1542097390208")}
      />
      <RadioButton
        label={text.sCLQ69}
        options={radioFiveSCL}
        {...register("1542097406000")}
      />
      <RadioButton
        label={text.sCLQ70}
        options={radioFiveSCL}
        {...register("1542097417753")}
      />
      <RadioButton
        label={text.sCLQ71}
        options={radioFiveSCL}
        {...register("1542097437601")}
      />
      <RadioButton
        label={text.sCLQ72}
        options={radioFiveSCL}
        {...register("1542097452595")}
      />
      <RadioButton
        label={text.sCLQ73}
        options={radioFiveSCL}
        {...register("1542097470834")}
      />
      <RadioButton
        label={text.sCLQ74}
        options={radioFiveSCL}
        {...register("1542097494356")}
      />
      <RadioButton
        label={text.sCLQ75}
        options={radioFiveSCL}
        {...register("1542097508074")}
      />
      <RadioButton
        label={text.sCLQ76}
        options={radioFiveSCL}
        {...register("1542097523912")}
      />
      <RadioButton
        label={text.sCLQ77}
        options={radioFiveSCL}
        {...register("1542097535860")}
      />
      <RadioButton
        label={text.sCLQ78}
        options={radioFiveSCL}
        {...register("1542097554284")}
      />
      <RadioButton
        label={text.sCLQ79}
        options={radioFiveSCL}
        {...register("1542097569050")}
      />
      <RadioButton
        label={text.sCLQ80}
        options={radioFiveSCL}
        {...register("1542097581693")}
      />
      <RadioButton
        label={text.sCLQ81}
        options={radioFiveSCL}
        {...register("1542097596653")}
      />
      <RadioButton
        label={text.sCLQ82}
        options={radioFiveSCL}
        {...register("1542097609047")}
      />
      <RadioButton
        label={text.sCLQ83}
        options={radioFiveSCL}
        {...register("1542097622135")}
      />
      <RadioButton
        label={text.sCLQ84}
        options={radioFiveSCL}
        {...register("1542097638288")}
      />
      <RadioButton
        label={text.sCLQ85}
        options={radioFiveSCL}
        {...register("1542097655058")}
      />
      <RadioButton
        label={text.sCLQ86}
        options={radioFiveSCL}
        {...register("1542097670714")}
      />
      <RadioButton
        label={text.sCLQ87}
        options={radioFiveSCL}
        {...register("1542097687442")}
      />
      <RadioButton
        label={text.sCLQ88}
        options={radioFiveSCL}
        {...register("1542097699761")}
      />
      <RadioButton
        label={text.sCLQ89}
        options={radioFiveSCL}
        {...register("1542097715547")}
      />
      <RadioButton
        label={text.sCLQ90}
        options={radioFiveSCL}
        {...register("1542097730324")}
      />
      <TextInput label={text.password} {...register("1560613578933")} />
      <div className="md:flex md:justify-end md:items-end border-2 border-ownGray-200 bg-white bg-opacity-90 p-2 rounded-lg w-full">
        <Button
          buttonName={text.submit}
          type="submit"
          isLoading={isPending || isLoading}
        />
      </div>

      {isSuccess && <Toastify isSuccess={isSuccess} />}
    </form>
  );
};

export default Scl90;
