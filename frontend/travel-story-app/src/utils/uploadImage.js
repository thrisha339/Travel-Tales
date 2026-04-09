import axiosInstance from "./axiosInstance";

const uploadImage = async (file) => {
  const base64 = await convertToBase64(file);

  const response = await axiosInstance.post("/image-upload", {
    image: base64,
  });

  return response.data;
};

const convertToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });

export default uploadImage;