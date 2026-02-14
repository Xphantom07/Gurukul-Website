const router = require('express').Router();

// Dummy routes - to be implemented
router.get('/', (req, res) => {
  res.json({ message: 'Departments endpoint' });
});

module.exports = router;
