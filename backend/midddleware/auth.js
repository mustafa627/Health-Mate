import jwt from "jsonwebtoken";

export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];  

    if (!token) {
      return res.status(401).json({
        message: "Access token required",
        status: false,
        data: null
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'hackathon123');
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: "Token expired",
        status: false,
        data: null
      });
    }
    
    return res.status(403).json({
      message: "Invalid token",
      status: false,
      data: null
    });
  }
};

export const LoginController = async (req, res, next) => {
  next();
}; 