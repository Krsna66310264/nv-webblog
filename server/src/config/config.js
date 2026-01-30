const config = {
  port: 8081,
  db: {
    database: process.env.DB_NAME || "nvwebblog-db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    options: {
      dialect: process.env.DIALECT || "sqlite",
      storage: "./nvwebblog-db.sqlite",
    },
    authentication: {
      jwtSecret: process.env.JWT_SECRET || "secret",
    },
  },
};


console.log(`Config loaded. Server port: http://localhost:${config.port}`);

module.exports = config;