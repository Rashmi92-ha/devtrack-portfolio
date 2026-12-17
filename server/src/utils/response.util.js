const sendSuccessResponse = (
  res,
  { statusCode = 200, message, data = null, count },
) => {
  const response = {
    success: true,
    message,
  };

  if (count !== undefined) {
    response.count = count;
  }

  response.data = data;

  return res.status(statusCode).json(response);
};

module.exports = {
  sendSuccessResponse,
};
