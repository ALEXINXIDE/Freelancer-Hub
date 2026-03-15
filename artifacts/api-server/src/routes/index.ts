import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import generateRouter from "./generate.js";
import historyRouter from "./history.js";
import templatesRouter from "./templates.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/generate", generateRouter);
router.use("/history", historyRouter);
router.use("/templates", templatesRouter);

export default router;
