import Application from "../application/application.model.js";
import User from "../../models/User.model.js";

export const getStats = async () => {
  const totalStudents = await User.countDocuments({ role: "student" });
  const totalApplications = await Application.countDocuments();
  const approved = await Application.countDocuments({ status: "approved" });

  return { totalStudents, totalApplications, approved };
};
