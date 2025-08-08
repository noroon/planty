import newsletterSubscriberService from './newsletterSubscriberService';

const newsletterSubscriberController = {
  async addNew(req, res, next) {
    try {
      const { statusCode, responseObj } =
        await newsletterSubscriberService.addSubscriber(req.body);
      res.status(statusCode).json(responseObj);
    } catch (err) {
      next(err);
    }
  },
};

export default newsletterSubscriberController;
