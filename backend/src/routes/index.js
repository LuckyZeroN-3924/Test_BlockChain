// src/routes/index.js

import { Router } from "express";
import applicationRoutes from "./application.routes.js";
import donationRoutes from "./donation.routes.js";
import authRoutes from "./auth.routes.js";
import payoutRoutes from "./payout.routes.js";

const router = Router();

router.use("/applications", applicationRoutes);
router.use("/donations", donationRoutes);
router.use("/auth", authRoutes);
router.use("/payouts", payoutRoutes);

export default router;
