// lib/asyncHandler.js
export const asyncHandler = (fn) => {
  return async (req, context) => {
    try {
      return await fn(req, context);
    } catch (error) {
      return Response.json(
        { success: false, message: error.message },
        { status: error.code || 500 }
      );
    }
  };
};
