const express = require('express');
const router = express.Router();
const {
  createIdea,
  getIdeas,
  getIdeaById,
  updateIdea,
  deleteIdea,
  voteIdea
} = require('../controllers/ideaController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createIdea)
  .get(getIdeas);

router.route('/:id')
  .get(getIdeaById)
  .put(protect, updateIdea)
  .delete(protect, deleteIdea);

router.route('/:id/vote')
  .post(protect, voteIdea);

module.exports = router;
