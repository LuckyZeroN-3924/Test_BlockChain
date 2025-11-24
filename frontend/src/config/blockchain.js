// src/config/blockchain.js
import { ethers } from "ethers";
import abiJson from "./ScholarshipFund.json"; // file ABI export từ Remix

const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  "0x0000000000000000000000000000000000000000";

const ABI = abiJson.abi || abiJson;

export async function getBrowserProvider() {
  if (!window.ethereum) {
    throw new Error("Bạn chưa cài MetaMask");
  }
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider;
}

export async function getSigner() {
  const provider = await getBrowserProvider();
  await provider.send("eth_requestAccounts", []); // bật popup connect
  return provider.getSigner();
}

export async function getReadOnlyContract() {
  const provider = await getBrowserProvider();
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
}

export async function getWriteContract() {
  const signer = await getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
}
