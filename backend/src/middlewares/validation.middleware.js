const validateSchema = (schema) => {
  return  (req, res, next) => {
        const check = schema.safeParse(req.body);
        if (!check.success) {
            return res.status(400).json({
                message: check.error.issues[0].message
            })
        }
        req.body = check.data;
        next();
    }
}

export default validateSchema;