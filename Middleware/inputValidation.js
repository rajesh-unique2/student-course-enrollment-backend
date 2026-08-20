const inputCheck = async (req, res, next) => {
  let { name, email, phone, dept } = req.body;
  try {
    if (!name || !email || !phone || !dept)
      return res.status(400).json({ message: "Invalid Input Field" });
    if (typeof email !== "string" || !email.endsWith("@gmail.com"))
      return res.status(400).json({ message: "Enter valid email Id" });
    if (String(phone).length !== 10)
      return res.status(400).json({ message: "Incorrect Mobile Number" });
    next();
  } catch (err) {
    console.error("inputCheck error:", err.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const courseCheck = async (req, res, next) => {
  try {
    let { name, credit, description } = req.body;
    if (!name || !credit || !description)
      return res.status(404).json({ message: "Invalid Input Field" });
    if (!(credit && (credit <= 5 && credit >= 0)))
      return res.status(404).json({ message: "Credits should be in 0 to 5" });
    next();
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { inputCheck,courseCheck };
