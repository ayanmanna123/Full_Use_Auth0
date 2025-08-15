import User from "../model/UserModel.js";
import Company from "../model/Company.model.js";

export const regestercompany = async (req, res) => {
  try {
    const { companyName } = req.body;
    if (!companyName) {
      return res.status(400).json({ message: "Please enter company name", success: false });
    }

    // Find the logged-in user by Auth0 ID
    const user = await User.findOne({ auth0Id: req.oidc.user.sub });
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }

    let company = await Company.findOne({ name: companyName });
    if (company) {
      return res.status(400).json({ message: "This company name already exists", success: false });
    }

    company = await Company.create({
      name: companyName,
      userid: user._id, // Use MongoDB ObjectId
    });

    return res.status(200).json({
      message: "Company registered successfully",
      company,
      success: true,
    });
  } catch (error) {
    console.error("COMPANY REGISTER ERROR:", error);
    return res.status(500).json({ message: "Internal server error", success: false });
  }
};
