export default function validateContact(req, res, next) {
  const { name, phone } = req.body;
  // Only check on create (POST) or if body has name/phone on PUT
  if (req.method === "POST") {
    if (!name || !phone) {
      return res.status(400).json({ message: "Missing required fields: name and phone" });
    }
  }
  // Basic phone validation
  if (phone && typeof phone === "string" && !/^\+?[0-9 \-()]{5,30}$/.test(phone)) {
    return res.status(400).json({ message: "Invalid phone format" });
  }
  next();
}
