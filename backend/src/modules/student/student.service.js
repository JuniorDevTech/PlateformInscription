import Student from "./student.model.js";

export const getProfile = async (userId) => {
  return await Student.findOne({ user: userId }).populate("user", "-password");
};
