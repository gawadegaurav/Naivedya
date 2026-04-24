const express = require('express');
const foodController = require('../controller/food.controller');
const authMiddelware = require('../middleware/auth.middleware');
const multer = require('multer');

const router = express.Router();


const upload = multer({
    storage: multer.memoryStorage()
});

router.post(
    '/',
    authMiddelware.authFoodPartnerMiddleware,
    upload.single('video'),
    foodController.createFood
);

router.get(
    '/',
    authMiddelware.authUserMiddleware,
    foodController.getFoodItems
)


module.exports = router;