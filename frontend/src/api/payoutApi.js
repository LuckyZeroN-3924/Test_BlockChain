// src/api/payoutApi.js
import axiosClient from "./axiosClient"; // dùng chung như applicationApi

const payoutApi = {
  // cho phép truyền params: { campaignId, walletAddress }
  getAll(params) {
    return axiosClient.get("/payouts", { params });
  },
};

export default payoutApi;
