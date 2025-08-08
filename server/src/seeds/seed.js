import mongoose from 'mongoose';
import logger from '../logger';
import initDBConnection from '../connectToMongoDB';

import users from './assets/collections/users';
import User from '../users/userModel';
import plants from './assets/collections/plants';
import Plant from '../plants/plantModel';
import pottingMixes from './assets/collections/pottingMixes';
import PottingMix from '../pottingMixes/pottingMixModel';
import requests from './assets/collections/requests';
import Request from '../plantRequests/plantRequestModel';
import newsletterSubscribers from './assets/collections/newsletterSubscribers';
import NewsletterSubscriber from '../newsletterSubscribers/newsletterSubscriberModel';
import { uploadFile } from '../utils/s3';

const loadData = async () => {
  try {
    await initDBConnection();

    await plants.forEach(async (plant) => {
      const { path, filename } = plant.image;
      await uploadFile({ path, filename });
    });

    await Plant.insertMany(plants);
    await PottingMix.insertMany(pottingMixes);
    await Request.insertMany(requests);
    await NewsletterSubscriber.insertMany(newsletterSubscribers);
    await User.insertMany(users);
    logger.info('collections initialized');
  } catch (error) {
    logger.error(`MongoDB connection error: ${error.message}`);
  } finally {
    mongoose.disconnect(() => {
      logger.info('Mongoose connection closed');
      process.exit(0);
    });
  }
};

loadData();
