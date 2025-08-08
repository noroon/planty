import plantRequestService from './plantRequestService';

const plantRequestController = {
  async get(req, res, next) {
    try {
      const requests = await plantRequestService.getRequests();
      res.status(200).json({ requests });
    } catch (err) {
      next(err);
    }
  },
  async addNew(req, res, next) {
    try {
      const { statusCode, responseObj } = await plantRequestService.addRequest(
        req.body,
      );
      res.status(statusCode).json(responseObj);
    } catch (err) {
      next(err);
    }
  },
};

export default plantRequestController;
