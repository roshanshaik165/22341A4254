const useragent = require("useragent");

module.exports = function logger(req, res, next) {
  const start = Date.now();
  const agent = useragent.parse(req.headers['user-agent']);

  res.on("finish", () => {
    const log = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      ip: req.ip,
      status: res.statusCode,
      responseTime: Date.now() - start,
      browser: agent.toAgent(),
      os: agent.os.toString()
    };
    console.log(JSON.stringify(log, null, 2)); // later save to MongoDB if required
  });

  next();
};
