const Asset = require('../models/asset');
const User = require('../models/User');

const createAsset = async (req, res) => {
  try {
    const { name, category, serialNumber, purchaseDate, status, assignedTo, location } = req.body;

    const asset = await Asset.create({
      name,
      category,
      serialNumber,
      purchaseDate,
      status,
      assignedTo: assignedTo || null,
      location,
      createdBy: req.user._id
    });

    res.status(201).json({
      message: 'Asset created successfully',
      asset
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssets = async (req, res) => {
  try {
    let assets;

    if (req.user.role === 'admin') {
      assets = await Asset.find()
        .populate('assignedTo', 'name email role')
        .populate('createdBy', 'name email role');
    } else {
      assets = await Asset.find({ assignedTo: req.user._id })
        .populate('assignedTo', 'name email role')
        .populate('createdBy', 'name email role');
    }

    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
      .populate('assignedTo', 'name email role')
      .populate('createdBy', 'name email role');

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    res.json(asset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    const updatedAsset = await Asset.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      message: 'Asset updated successfully',
      asset: updatedAsset
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    await asset.deleteOne();

    res.json({ message: 'Asset deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssetStats = async (req, res) => {
  try {
    const totalAssets = await Asset.countDocuments();
    const availableAssets = await Asset.countDocuments({ status: 'Available' });
    const assignedAssets = await Asset.countDocuments({ status: 'Assigned' });
    const maintenanceAssets = await Asset.countDocuments({ status: 'Maintenance' });

    res.json({
      totalAssets,
      availableAssets,
      assignedAssets,
      maintenanceAssets
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const assignAsset = async (req, res) => {
  try {
    const { assignedTo } = req.body;

    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    const user = await User.findById(assignedTo);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    asset.assignedTo = assignedTo;
    asset.status = 'Assigned';

    await asset.save();

    res.json({
      message: 'Asset assigned successfully',
      asset
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const unassignAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    asset.assignedTo = null;
    asset.status = 'Available';

    await asset.save();

    res.json({
      message: 'Asset unassigned successfully',
      asset
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAsset,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
  getAssetStats,
  assignAsset,
  unassignAsset
};