export const isUser = async (req, res, next) => {
  const userRole = req.user.role;
  if (userRole == "user") {
    next();
  } else {
    res.json({
      succes: false,
      auth: false,
      MessagePort: "You are not User",
    });
  }
};
export const isAdmin = async (req, res, next) => {
    const userRole = req.user.role;
    
  if (userRole == "admin") {
    next();
  } else {
    res.json({
      succes: false,
      auth: false,
      MessagePort: "You are not Admin",
    });
  }
};
