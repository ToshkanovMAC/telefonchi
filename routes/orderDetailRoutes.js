const express = require('express');
const OrderDetail = require('../models/OrderDetail');
const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const detail = new OrderDetail(req.body);
        await detail.save();
        res.json(detail);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    const details = await OrderDetail.find()
        .populate('order_id')
        .populate({
            path: 'phone_id',
            populate: { path: 'model_id', populate: { path: 'brand_id' } }
        });
    res.json(details);
});

router.put('/:id', async (req, res) => {
    const detail = await OrderDetail.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(detail);
});

router.delete('/:id', async (req, res) => {
    await OrderDetail.findByIdAndDelete(req.params.id);
    res.json({ message: "OrderDetail o‘chirildi" });
});

module.exports = router;