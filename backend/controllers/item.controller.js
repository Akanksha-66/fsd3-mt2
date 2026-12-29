const mongoose = require("mongoose");
const Item = require("../models/Item");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const ALLOWED_UPDATE_FIELDS = [
  "itemName",
  "description",
  "reportType",
  "category",
  "location",
  "reportDate",
  "studentName",
  "rollNumber",
  "contactEmail",
  "status",
];

// POST /api/items - Create a new lost/found item report
exports.createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    // Initial status of every new report is always Open
    const item = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: "Open",
    });

    res.status(201).json(item);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Failed to create item report" });
  }
};

// GET /api/items - Get all item reports with optional search and filters
exports.getItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };
    }

    if (reportType && reportType !== "All") {
      filter.reportType = reportType;
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (status && status !== "All") {
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch item reports" });
  }
};

// GET /api/items/:id - Get complete item details
exports.getItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch item details" });
  }
};

// PUT /api/items/:id - Update item details or status
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided for update" });
    }

    const item = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(item);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Failed to update item report" });
  }
};

// DELETE /api/items/:id - Delete an item report
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json({ message: "Item report deleted successfully", id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete item report" });
  }
};