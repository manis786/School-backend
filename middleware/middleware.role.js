export const verifyRole = (allowedRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user?.role;
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({ message: "Access Denied: Aapke paas is action ki ijazat nahi hai." });
      }
      next();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
};