import express from 'express';
import { authController } from '../controllers/auth.controller';
import { protect } from '../common/middlewares/protect.middleware';
import { checkPermission } from '../common/middlewares/check-permission.middleware';

const authRouter = express.Router();


authRouter.post('/signup', authController.signup);
authRouter.post('/signin', authController.signin);
authRouter.post('/refresh-token', authController.refreshToken);

export default authRouter;