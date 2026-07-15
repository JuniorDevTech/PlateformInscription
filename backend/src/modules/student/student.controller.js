import * as studentService from "./student.service.js";

export const getMyProfile = async (req, res, next) => {
  try {
    const profile = await studentService.getProfile(req.user._id);
    res.json(profile);
  } catch (error) {
    next(error);
  }
};
