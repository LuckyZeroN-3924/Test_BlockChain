// src/services/blockchain.service.js

import { ethers } from "ethers";
import { getContract } from "../config/blockchain.js";

/**
 * Gửi tiền ủng hộ vào 1 campaign trên smart contract
 * @param {number|string} campaignId - id campaign (uint256 bên Solidity)
 * @param {number|string} amountEth - số ETH muốn ủng hộ (vd: "0.01")
 * @returns {{ txHash: string }}
 */
export async function contributeOnChain(campaignId, amountEth) {
  const contract = getContract(); // contract đã gắn signer (ví Metamask hoặc private key)
  const value = ethers.parseEther(amountEth.toString());

  const tx = await contract.contribute(campaignId, { value });
  const receipt = await tx.wait();

  return { txHash: receipt.transactionHash };
}

/**
 * Phân phối học bổng cho 1 sinh viên
 * (dùng hàm distribute(uint256 id, address[] recipients, uint256[] amounts))
 * @param {number|string} campaignId - id campaign
 * @param {string} studentAddress - địa chỉ ví của sinh viên
 * @param {number|string} amountEth - số ETH cấp học bổng
 * @returns {{ txHash: string }}
 */
export async function payoutOnChain(campaignId, studentAddress, amountEth) {
  const contract = getContract(); // phải là owner vì hàm distribute có onlyOwner
  const amountWei = ethers.parseEther(amountEth.toString());

  const recipients = [studentAddress];
  const amounts = [amountWei];

  const tx = await contract.distribute(campaignId, recipients, amounts);
  const receipt = await tx.wait();

  return { txHash: receipt.transactionHash };
}

/**
 * (OPTIONAL) Hoàn tiền nếu campaign không đạt goal
 * Tương ứng với hàm refund(uint256 id) trong contract.
 * Gọi khi người dùng muốn lấy lại tiền quyên góp.
 */
export async function refundOnChain(campaignId) {
  const contract = getContract();
  const tx = await contract.refund(campaignId);
  const receipt = await tx.wait();

  return { txHash: receipt.transactionHash };
}
