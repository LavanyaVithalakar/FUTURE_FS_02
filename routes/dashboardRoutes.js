const express = require("express");
const router = express.Router();
const Client = require("../models/Client");
const Lead = require("../models/Lead");
const Followup = require("../models/Followup");

router.get("/stats", async (req, res) => {
  try {
    const totalClients = await Client.countDocuments();
    const totalLeads = await Lead.countDocuments();

    // Get lead counts by status
    const leadsByStatus = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const leadStats = {
      new: 0,
      contacted: 0,
      qualified: 0,
      won: 0,
      lost: 0,
    };

    leadsByStatus.forEach((item) => {
      const status = item._id ? item._id.toLowerCase() : "new";
      if (leadStats.hasOwnProperty(status)) {
        leadStats[status] = item.count;
      }
    });

    // Get today's date range
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );
    const endOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );

    const todayFollowups = await Followup.countDocuments({
      followupDate: {
        $gte: startOfDay,
        $lt: endOfDay,
      },
    });

    res.json({
      totalClients,
      totalLeads,
      todayFollowups,
      leadStats,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
