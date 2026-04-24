const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

async function createFood(req, res) {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "File not provided"
        });
    }

    const fileUploadResult = await storageService.uploadFile(
        req.file.buffer.toString("base64"),
        uuid()
    );

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    });

    return res.status(201).json({
        message: "food created successfully",
        food: foodItem
    });

}

async function getFoodItems(req,res){
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message:"Food item fetched successfully",
        foodItems
    })
}
module.exports = {
    createFood,
    getFoodItems
};