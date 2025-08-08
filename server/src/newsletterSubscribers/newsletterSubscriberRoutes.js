import express from 'express';
import newsletterSubscriberController from './newsletterSubscriberController';

const router = express.Router();

router.post('/newsletter', newsletterSubscriberController.addNew);

export default router;
