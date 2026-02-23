const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    // 1. Get token from the header (Bearer Token)
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        // 2. Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Add user ID from the token to the request object
        req.user = decoded;

        // 4. Move to the next function
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = auth;
