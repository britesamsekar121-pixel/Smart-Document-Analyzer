const validateSchema = (req, res, next) => {
  const { title } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Invalid document title",
      });
    }

    req.body.title = title.trim();
  }

  next();
};

export default validateSchema;
