import { CITY_WITH_PAGE, CITY_WITHOUT_PAGE } from "../../api/constApi";
import { authHeader } from "./authHeader";
import { apiInstance } from "./axiosApi";


export const cityWithPageListApi = (payload) => {
    return apiInstance.post(CITY_WITH_PAGE, payload, {
        headers: authHeader(),
    });
};
export const cityWithOutPageListApi = (payload) => {
    return apiInstance.post(CITY_WITHOUT_PAGE, payload, {
        headers: authHeader(),
    });
};
