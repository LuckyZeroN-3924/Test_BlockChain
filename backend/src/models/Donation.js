import mongoose from "mongoose";

const DonationSchema = new mongoose.Schema(
  {
    walletAddress: { type: String, required: true },
    campaignId: { type: Number, required: true }, // id campaign trên contract
    amountEth: { type: String, required: true },
    txHash: String,
  },
  { timestamps: true }
);

export default mongoose.model("Donation", DonationSchema);
