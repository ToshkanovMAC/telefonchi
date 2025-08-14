const express = require('express');
const Model = require('../models/Modell ');
const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const model = new Model(req.body);
        await model.save();
        res.json(model);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    const models = await Model.find().populate('brand_id');
    res.json(models);
});

router.put('/:id', async (req, res) => {
    const model = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(model);
});

router.delete('/:id', async (req, res) => {
    await Model.findByIdAndDelete(req.params.id);
    res.json({ message: "Model o‘chirildi" });
});

module.exports = router;