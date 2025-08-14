const express = require('express');
const Phone = require('../models/phone');
const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const phone = new Phone(req.body);
        await phone.save();
        res.json(phone);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    const phones = await Phone.find().populate({
        path: 'model_id',
        populate: { path: 'brand_id' }
    });
    res.json(phones);
});

router.put('/:id', async (req, res) => {
    const phone = await Phone.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(phone);
});

router.delete('/:id', async (req, res) => {
    await Phone.findByIdAndDelete(req.params.id);
    res.json({ message: "Phone o‘chirildi" });
});

module.exports = router;