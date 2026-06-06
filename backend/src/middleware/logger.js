export const logger = (req, res, next) => {
  console.log(
    req.method + " | Link = " + req.url + " | " + new Date().toISOString(),
  );
  next();
};
