const jwt = require('jsonwebtoken');

// This middleware function verifies the JSON Web Token from the request header.
module.exports = function (req, res, next) {
    // Get token from the 'x-auth-token' header
    const token = req.header('x-auth-token');

    // Check if no token is present
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Verify the token
    try {
        // Decode the token using the JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the decoded user payload to the request object
        req.user = decoded.user;
        
        // Proceed to the next middleware or route handler
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};
