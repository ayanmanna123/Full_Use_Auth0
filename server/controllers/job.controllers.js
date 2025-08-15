import Job from "../model/job.model.js";
 
import mongoose from "mongoose";

// #1 Create a job
export const jobPortal = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experiencelavel,
      position,
      companyId,
    } = req.body;

    const userId = req.id;

    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experiencelavel ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "All fields are required.",
        success: false,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        message: "Invalid company ID format.",
        success: false,
      });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(" "),
      salary,
      location,
      jobType,
      experiencelavel,
      position,
      company: companyId,
      createdBy: userId,
    });

    return res.status(200).json({
      message: "New job created successfully.",
      success: true,
      job,
    });
  } catch (error) {
    console.error("JOB CREATE ERROR:", error);
    return res.status(500).json({
      message: "Internal server error while creating job.",
      success: false,
    });
  }
};