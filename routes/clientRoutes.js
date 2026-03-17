const express = require("express");
const router = express.Router();
const Client = require("../models/Client");

// CREATE
router.post("/", async (req, res) => {
  const client = await Client.create(req.body);
  res.json(client);
});

// READ
router.get("/", async (req, res) => {
  try {
    let query = {};
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { email: { $regex: req.query.search, $options: "i" } },
        { company: { $regex: req.query.search, $options: "i" } },
      ];
    }

    const clients = await Client.find(query);
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  const client = await Client.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(client);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;
