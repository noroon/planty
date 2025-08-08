import express from 'express';
import { authorization } from '../middlewares/authorization';
import plantRequestController from './plantRequestController';

const router = express.Router();

router.get(
  '/plant-request',
  authorization.verifyToken,
  authorization.isAdmin,
  plantRequestController.get,
);

router.post(
  '/plant-request',
  authorization.verifyToken,
  plantRequestController.addNew,
);

export default router;
