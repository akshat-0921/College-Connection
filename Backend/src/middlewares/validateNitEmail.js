export const validateNitEmail = (req, res, next) => {
  const { email, role } = req.body;

  let regex;

  if (role === "STUDENT") {
    // For students: strict format check
    regex = /^[a-z]+_[a-z]+_[0-9]+@[a-z]+\.nits\.ac\.in$/;
  } else if (role === "PROFESSOR") {
    // For professors: only check domain is correct
    regex = /^[^@]+@[a-z]+\.nits\.ac\.in$/;
  } else {
    return res.status(400).json({ message: "Invalid role specified" });
  }

  if (!regex.test(email)) {
    return res.status(400).json({ message: "Invalid NIT email format" });
  }

  next();
};
