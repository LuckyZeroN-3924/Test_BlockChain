import { getContract } from "../config/blockchain.js";

// Ví dụ: lấy thông tin 1 campaign theo id từ contract
export async function getCampaignOnChain(id) {
  const contract = getContract();
  const c = await contract.campaigns(id); // tên mapping theo contract của bạn
  return {
    title: c.title,
    description: c.description,
    goal: c.goal.toString(),
    raised: c.raised.toString(),
    deadline: c.deadline.toString(),
    closed: c.closed,
  };
}
