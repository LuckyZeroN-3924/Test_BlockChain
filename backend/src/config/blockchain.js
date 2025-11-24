import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const abiPath = path.resolve("src/blockchain/abi/ScholarshipFund.json");
const scholarshipAbi = JSON.parse(fs.readFileSync(abiPath, "utf8"));

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

export function getContract() {
  return new ethers.Contract(
    process.env.CONTRACT_ADDRESS,
    scholarshipAbi,
    wallet
  );
}
