import axiosInstance from "../utils/axiosInstance"

export const createShortUrl = async (url, slug) => {
  const { data } = await axiosInstance.post("/api/create", { url, slug });
  console.log(data);

  return {
    shortUrl: data.shortUrl,
    qrCode: data.qrCode
  };
};

