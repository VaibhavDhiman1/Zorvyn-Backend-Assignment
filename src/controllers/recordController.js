const Record = require("../models/Record")

// For creating records
const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    if (!amount || !type || !category || !date) {
      return res.status(400).json({ message: "All fields required" });
    }

    const record = await Record.create({
      amount,
      type,
      category,
      date,
      notes,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      message: "Record created",
      record,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create record" });
  }
};

// To get the records
const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    const filter = { isDeleted: false };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const records = await Record.find(filter).sort({ date: -1 });

    return res.status(200).json({
      count: records.length,
      records,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch records" });
  }
};

// To update the records
const updateRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    return res.status(200).json({
      message: "Record updated",
      record,
    });
  } catch (error) {
    return res.status(500).json({ message: "Update failed" });
  }
};

// To delete the records
const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true },
    );

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    return res.status(200).json({
      message: "Record deleted",
    });
  } catch (error) {
    return res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};