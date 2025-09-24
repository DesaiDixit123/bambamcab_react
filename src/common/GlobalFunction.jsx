import toast from "react-hot-toast";
import { imageArray } from "./CommonArray";

export const handleChangeImage = (event, setFieldValue, name) => {
    const file = event.target.files[0];
    if (!imageArray.includes(file?.type)) {
        toast.error("File type is not allowed.");
        return;
    }
    setFieldValue(name, file);
    const reader = new FileReader();
    reader.readAsDataURL(file);
}

export const handleDeleteImage = (setFieldValue, name) => {
    setFieldValue(name, "");
}