const express = require('express');
const Brand = require('../models/Brand');
const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const brand = new Brand(req.body);
        await brand.save();
        res.json(brand);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    const brands = await Brand.find();
    res.json(brands);
});

router.put('/:id', async (req, res) => {
    const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(brand);
});

router.delete('/:id', async (req, res) => {
    await Brand.findByIdAndDelete(req.params.id);
    res.json({ message: "Brand o‘chirildi" });
});

module.exports = router;