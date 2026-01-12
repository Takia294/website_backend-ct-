const role = roleName => (req, res, next) => {
  if (req.user.role !== roleName) {
    return res.status(403).json({ message: "Access denied" })
  }
  next()
}

export default role
