import { request } from "../api/axiosInstance";

export const downloadCSV = async (endPoint, fileName, toast) => {
    try {
      const response = await request({
        url: `${endPoint}/export`,
        method: "GET",
        responseType: "blob",
      });

      const blob = new Blob([response], { type: "text/csv;charset=utf-8;" });

      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.setAttribute("download", `${fileName}.csv`);
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading CSV:", error);
      toast.error("Error in generating CSV");
    }
  };