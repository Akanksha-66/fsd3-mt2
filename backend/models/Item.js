const mongoose = require("mongoose");

const REPORT_TYPES = ["Lost", "Found"];
const CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
const STATUSES = ["Open", "Claimed", "Returned"];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      maxlength: [120, "Item name cannot exceed 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    reportType: {
      type: String,
      enum: {
        values: REPORT_TYPES,
        message: "Report type must be either Lost or Found",
      },
      required: [true, "Report type is required"],
    },
    category: {
      type: String,
      enum: {
        values: CATEGORIES,
        message: "Please select a valid category",
      },
      required: [true, "Category is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [200, "Location cannot exceed 200 characters"],
    },
    reportDate: {
      type: Date,
      required: [true, "Report date is required"],
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      maxlength: [100, "Student name cannot exceed 100 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      maxlength: [50, "Roll number cannot exceed 50 characters"],
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: "Status must be Open, Claimed, or Returned",
      },
      default: "Open",
    },
  },
  {
    timestamps: true,
    collection: "items",
  }
);

module.exports = mongoose.model("Item", itemSchema);