const axios = require("axios");

const checkurl = async (url) => {
  try {
    const startTime = Date.now();

    const response = await axios.get(url);

    const endTime = Date.now();

    const responseTime = endTime - startTime;

    return {
      success: true,
      status: response.status,
      responseTime: responseTime,
    };

  } catch (error) {
    return {
      success: false,
      status: error.response?.status || 500,
      responseTime: 0,
    };
  }
};

module.exports = {
  checkurl,
};