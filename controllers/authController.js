import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const createToken = user =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" })
    }

    const exists = await User.findOne({ email })
    if (exists) {
      return res.status(400).json({ message: "Email already registered" })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "user"
    })

    const token = createToken(user)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000
    })

    res.status(201).json({
      message: "Registered successfully",
      user: { name: user.name, email: user.email, role: user.role }
    })
  } catch {
    res.status(500).json({ message: "Server error" })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = createToken(user)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000
    })

    res.json({
      message: "Login successful",
      user: { name: user.name, email: user.email, role: user.role }
    })
  } catch {
    res.status(500).json({ message: "Server error" })
  }
}

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })

  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" })
  }

  const match = await bcrypt.compare(password, user.password)
  if (!match) {
    return res.status(400).json({ message: "Invalid credentials" })
  }

  const token = createToken(user)
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production"
  })

  res.json({ message: "Admin login successful" })
}

export const logout = (req, res) => {
  res.clearCookie("token")
  res.json({ message: "Logout successful" })
}
