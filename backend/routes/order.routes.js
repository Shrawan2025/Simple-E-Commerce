// order router
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');  

// get all orders
router.get('/', orderController.getAllOrders);

// get a single order by id
router.get('/:id', orderController.getOrderById);

// create a new order
router.post('/', orderController.createOrder);

// update an existing order by id
router.put('/:id', orderController.updateOrderById);

// delete an order by id
router.delete('/:id', orderController.deleteOrderById);

module.exports = router;