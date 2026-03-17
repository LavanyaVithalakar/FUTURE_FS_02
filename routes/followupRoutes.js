const express = require("express");
const router = express.Router();
const Followup = require("../models/Followup");
const mongoose = require("mongoose");

// CREATE
router.post("/", async (req, res) => {
  try {
    const { clientId, followupDate, notes } = req.body;

    const followupData = {
      followupDate,
      notes,
    };

    // Only add clientId if it's a valid ObjectId
    if (clientId && mongoose.Types.ObjectId.isValid(clientId)) {
      followupData.clientId = clientId;
    }

    const followup = await Followup.create(followupData);
    res.json(followup);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    let query = {};
    if (req.query.search) {
      query.$or = [
        { notes: { $regex: req.query.search, $options: "i" } },
        { "clientId.name": { $regex: req.query.search, $options: "i" } },
      ];
    }
    if (req.query.client) {
      query.clientId = req.query.client;
    }
    if (req.query.dateFrom) {
      query.followupDate = { $gte: new Date(req.query.dateFrom) };
    }
    if (req.query.dateTo) {
      query.followupDate = query.followupDate || {};
      query.followupDate.$lte = new Date(req.query.dateTo);
    }

    const followups = await Followup.find(query).populate("clientId");
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ SINGLE
router.get("/:id", async (req, res) => {
  try {
    const followup = await Followup.findById(req.params.id).populate(
      "clientId",
    );
    res.json(followup);
  } catch (error) {
    res.status(404).json({ error: "Followup not found" });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const { clientId, followupDate, notes } = req.body;

    const followupData = {
      followupDate,
      notes,
    };

    // Only add clientId if it's a valid ObjectId
    if (clientId && mongoose.Types.ObjectId.isValid(clientId)) {
      followupData.clientId = clientId;
    }

    const followup = await Followup.findByIdAndUpdate(
      req.params.id,
      followupData,
      {
        new: true,
      },
    );
    res.json(followup);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Followup.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
