import axios from "axios";
import { baseUrl } from "../../api/baseUrl";
import toast from "react-hot-toast";

export const apiInstance = axios.create({
    baseURL: baseUrl,
});

apiInstance.interceptors.response.use(
    (response) => {
        if (response?.data?.IsSuccess) {
            // toast.success(response?.data?.Message);
        } else {
            toast.error(response?.data?.Message);
        }
        return response;
    },
    (error) => {
        toast.error(error?.response?.data?.Message);
        console.error("Axios Error:", error);
        const errorMessage =
            error?.response?.data?.Message || error?.response?.data?.message;
        if (typeof errorMessage === "string") {
            // toast.error(errorMessage);
        } else if (Array.isArray(errorMessage)) {
            errorMessage.forEach((msg) => console.log("msg", msg));
        } else {
            console.log("Something went wrong!");
        }

        return Promise.reject(error);
    }
);