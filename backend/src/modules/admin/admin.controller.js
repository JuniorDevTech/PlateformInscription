import * as adminService from "./admin.service.js";

export const stats = async (req, res, next) => {
  try {
    const data = await adminService.getStats();
    res.json(data);
  } catch (error) {
    next(error);
  }
};
