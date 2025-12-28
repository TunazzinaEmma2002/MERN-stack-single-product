const express = require('express');
const { order, getAllOrders } = require('../controllers/orderController');
const router = express.Router();

router.get('/status', (req, res) => {
    res.json({ status: 'API is running'});
});

router.post('/order', order)
router.get('/orders', getAllOrders);
   


module.exports = router;