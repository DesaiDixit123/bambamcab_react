import { BB_HUB_WITH_PAGE } from "../../api/constApi";
import { authHeader } from "./authHeader";
import { apiInstance } from "./axiosApi";

export const BBHubPageListApi = (payload) => {
    return apiInstance.post(BB_HUB_WITH_PAGE, payload, {
        headers: authHeader(),
    });
};