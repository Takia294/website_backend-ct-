import User from "../models/User.js"

export const getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password")
  res.json(user)
}

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password")
  res.json(users)
}
