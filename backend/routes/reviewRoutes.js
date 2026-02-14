const router = require('express').Router();

// Dummy routes - to be implemented
router.get('/', (req, res) => {
  res.json({ message: 'Reviews endpoint' });
});

module.exports = router;
