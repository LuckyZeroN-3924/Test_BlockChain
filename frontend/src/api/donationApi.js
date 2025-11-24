import axiosClient from "./axiosClient";

const donationApi = {
  donate(data) {
    return axiosClient.post("/donations", data);
  },
  list(params) {
    return axiosClient.get("/donations", { params });
  },
  refund(campaignId) {
    return axiosClient.post("/donations/refund", { campaignId });
  },
};

export default donationApi;
