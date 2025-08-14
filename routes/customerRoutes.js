const express = require('express');
const Customer = require('../models/customer');
const router = express.Router();
/// gaaaa
router.post('/', async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();
        res.json(customer);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    const customers = await Customer.find();
    res.json(customers);
});

router.put('/:id', async (req, res) => {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(customer);
});

router.delete('/:id', async (req, res) => {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer o‘chirildi" });
});

module.exports = router;