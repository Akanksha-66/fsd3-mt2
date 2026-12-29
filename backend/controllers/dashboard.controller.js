const Item = require("../models/Item");

// GET /api/dashboard - Get item report statistics
exports.getDashboard = async (req, res) => {
  try {
    const [total, lost, found, open, claimed, returned] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Claimed" }),
      Item.countDocuments({ status: "Returned" }),
    ]);

    res.status(200).json({
      total,
      lost,
      found,
      open,
      claimed,
      returned,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch dashboard statistics" });
  }
};