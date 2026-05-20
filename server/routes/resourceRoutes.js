const express = require('express');
const multer = require('multer');
const Resource = require('../models/Resource');

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    console.log(req.body);
    console.log(req.file);

    const resource = new Resource({
      title: req.body.title,
      subject: req.body.subject,
      description: req.body.description,
      file: req.file.filename
    });

    await resource.save();

    res.status(201).json(resource);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find();

    res.json(resources);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Resource deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
router.put('/download/:id', async (req, res) => {
  try {
    const resource = await Resource.findById(
      req.params.id
    );

    resource.downloads += 1;

    await resource.save();

    res.json(resource);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
router.put('/:id', async (req, res) => {
  try {
    const updatedResource =
      await Resource.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedResource);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
module.exports = router;