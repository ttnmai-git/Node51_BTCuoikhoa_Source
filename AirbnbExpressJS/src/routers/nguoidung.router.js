import express from 'express';
import { nguoidungController } from '../controllers/nguoidung.controller';
import { protect } from '../common/middlewares/protect.middleware';
import { uploadLocal } from '../common/multer/local.multer';

const nguoidungRouter = express.Router();

// Tạo route CRUD
nguoidungRouter.post('/upload-avatar-local', protect, uploadLocal.single('avatar'), nguoidungController.avatarLocal);

nguoidungRouter.get('/', nguoidungController.findAll);
nguoidungRouter.get('/:id', nguoidungController.findOne);
nguoidungRouter.put('/:id', nguoidungController.update);
nguoidungRouter.delete('/:id', nguoidungController.remove);

export default nguoidungRouter;