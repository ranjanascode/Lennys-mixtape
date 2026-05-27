import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mixtapeRouter from "./mixtape";

const router: IRouter = Router();

router.use(healthRouter);
router.use(mixtapeRouter);

export default router;
