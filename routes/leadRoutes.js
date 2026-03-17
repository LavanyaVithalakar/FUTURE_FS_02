const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// CREATE
router.post("/", async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    let query = {};
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { email: { $regex: req.query.search, $options: "i" } },
        { notes: { $regex: req.query.search, $options: "i" } },
      ];
    }
    if (req.query.status) query.status = req.query.status;
    if (req.query.source) query.source = req.query.source;

    const leads = await Lead.find(query).populate("clientId");
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ SINGLE
router.get("/:id", async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate("clientId");
  res.json(lead);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(lead);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;
