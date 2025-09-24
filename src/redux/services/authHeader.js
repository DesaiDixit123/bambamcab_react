export const authHeader = () => {
    const token = localStorage.getItem("accessToken");
    return { Authorization: `bearer ${token}`, 'Content-Type': 'application/json ' };
};

export const fileAuthHeader = () => {
    const token = localStorage.getItem("accessToken");
    return { Authorization: `bearer ${token}` };
}