const Record = require("../models/Record");

// To get the summary
const getSummary = async (req, res) => {
  try {
    const income = await Record.aggregate([
      { $match: { type: "income", isDeleted: false } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const expense = await Record.aggregate([
      { $match: { type: "expense", isDeleted: false } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = income[0]?.total || 0;
    const totalExpense = expense[0]?.total || 0;

    return res.status(200).json({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
    });
  } catch (error) {
    return res.status(500).json({ message: "Summary failed" });
  }
};

// To get the totals of categories
const getCategoryTotals = async (req, res) => {
  try {
    const data = await Record.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: "Category summary failed" });
  }
};

// To get recent activity
const getRecentActivity = async (req, res) => {
  try {
    const records = await Record.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json(records);
  } catch (error) {
    return res.status(500).json({ message: "Recent activity failed" });
  }
};

// To get monthly trends
const getMonthlyTrends = async (req, res) => {
  try {
    const data = await Record.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: "Trend failed" });
  }
};

module.exports = {
  getSummary,
  getCategoryTotals,
  getRecentActivity,
  getMonthlyTrends,
};