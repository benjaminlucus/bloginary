class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        errors = [],
        stack = ""
    ) {
        super(message);   // 👈 call parent Error class (built-in)
        
        this.statusCode = statusCode;  // HTTP status code (404, 500, etc.)
        this.data = null;              // optional extra data
        this.message = message;        // human-readable message
        this.success = false;          // API error = false (not successful)
        this.errors = errors;          // store details (validation errors, etc.)

        // stack trace (helps debugging where error happened)
        if (stack) {
            this.stack = stack;  
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export { ApiError };
