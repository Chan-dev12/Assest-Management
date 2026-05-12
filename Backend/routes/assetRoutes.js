const express = require('express');
const router = express.Router();
const {
  createAsset,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
  getAssetStats,
  assignAsset,
  unassignAsset
} = require('../controllers/assetController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, adminOnly, createAsset);
router.get('/', protect, getAssets);
router.get('/stats', protect, getAssetStats);
router.get('/:id', protect, getAssetById);
router.put('/:id', protect, adminOnly, updateAsset);
router.put('/:id/assign', protect, adminOnly, assignAsset);
router.put('/:id/unassign', protect, adminOnly, unassignAsset);
router.delete('/:id', protect, adminOnly, deleteAsset);

module.exports = router;