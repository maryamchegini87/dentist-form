import axios from "axios";
import { baseURL, GWT } from "constants/services";
import { bToA } from "services/utils";

// Axios Request

export const requestFn = async (
  jobId?: number,
  dataInfo?: object | FormData
) => {
  const token = localStorage.getItem("token");
  const detail = dataInfo ? bToA(dataInfo) : bToA({});
  const formData = new FormData();
  formData.append("detail", detail);
  formData.append("jobId", `${jobId}`);
  formData.append("token", `${token}`);
  formData.append("gwt", GWT);

  return await axios({
    method: "POST",
    url: baseURL,
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// react query request

interface IRequestFunctionParams {
  jobId?: number;
  dataInfo?: object | FormData;
  page?: number;
  pageSize?: number;
}

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;

export const requestFunction = async ({
  jobId,
  dataInfo,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
}: IRequestFunctionParams) => {
  const token = localStorage.getItem("token");
  const detail = dataInfo ? bToA(dataInfo) : bToA({});
  const formData = new FormData();
  formData.append("detail", detail);
  formData.append("jobId", `${jobId}`);
  formData.append("token", `${token}`);
  formData.append("gwt", GWT);
  formData.append("offset", ((page - 1) * pageSize).toString());
  formData.append("limit", pageSize.toString());

  const response = await axios({
    method: "POST",
    url: baseURL,
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// react query request

// export const requestFunction = async (
//   jobId?: number,
//   dataInfo?: object | FormData,
//   blobInfo?: object
// ) => {
//   const token = localStorage.getItem("token");
//   const formData = new FormData();
//   for (const key in blobInfo) {
//     dataInfo ? [key] : "blob";
//     //@ts-expect-error Explain: it's an object
//     formData.append(key, blobInfo[key]);
//   }
//   const detail = dataInfo ? bToA(dataInfo) : bToA({});
//   formData.append("detail", detail);
//   formData.append("jobId", `${jobId}`);
//   formData.append("token", `${token}`);
//   formData.append("gwt", GWT);

//   const response = await axios({
//     method: "POST",
//     url: baseURL,
//     data: formData,
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
//   return response.data;
// };
