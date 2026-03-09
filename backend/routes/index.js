const express = require('express');
const { getCityInfo, getCity } = require('./city');

const router = express.Router();

router.get("/citys", (req, res) => {
    getCity().then((data) => {
        if (data) {
            res.status(200).json(data)
        } else {
            res.status(404).json({ error: "Error fetching communes" });
        }
    }).catch((err) => {
        console.error('Error in /citys route:', err);
        res.status(500).json({ error: 'Internal server error' });
    })
})

router.get("/:city", (req, res) => {
    const city = req.params.city;
    getCityInfo(city).then((data) => {
        if (data) {
            res.status(200).json(data);
        } else {
            res.status(404).json({ error: "City not found or error fetching data" });
        }
    });
})

module.exports = router;