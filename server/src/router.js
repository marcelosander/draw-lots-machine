const express = require("express");
const router = express.Router();

const core = require("./core");

router.get("/", (req, res) => {
  const time = Date.now();
  const message = "viva o tucano!!!";
  const description = "healthcheck"
  return res.json({ time, message, description });
});

router.get("/values", (req, res) => {
  const values = core.readValues();
  return res.json({ values });
});

router.delete("/values", (req, res) => {
  core.clearValues();
  return res.json({});
});

router.post("/run", (req, res) => {
  const { min, max, size } = req.body;
  if (min >= max || size <= 0) {
    return res.status(400)
      .json({ error: "Intervalo ou quantidade inválidos" });
  }
  const values = core.run(max, min, size, true);
  return res.json({ values });
});

module.exports = router;
