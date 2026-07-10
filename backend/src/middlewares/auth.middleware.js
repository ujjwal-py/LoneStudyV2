import jwt from "jsonwebtoken"


const protect = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "token not found"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded.user;
        next();
    }
    catch(err) {
        // console.log(err);
        res.status(401).json({message: "Invalid token"})
    }
}

export default protect;




