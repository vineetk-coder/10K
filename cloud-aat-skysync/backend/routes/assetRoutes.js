const express = require('express');
const router = express.Router();
const { getAssets, createAsset, deleteAsset } = require('../controllers/assetController');

router.route('/')
    .get(getAssets)
    .post(createAsset);

router.route('/:id')
    .delete(deleteAsset);

module.exports = router;
