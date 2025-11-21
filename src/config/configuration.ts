export default () => ({
  port: process.env.PORT || 3000,
  mongo_uri: process.env.MONGO_URL,
  environment: process.env.NODE_ENV,
});
