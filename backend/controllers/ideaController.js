const Idea = require('../models/Idea');
const Vote = require('../models/Vote');

// @desc    Create a new idea
// @route   POST /api/ideas
// @access  Private
const createIdea = async (req, res) => {
  try {
    const { title, problemStatement, domain, description, technologies, expectedImpact, status } = req.body;

    // Validate required fields
    if (!title || !problemStatement || !domain || !description || !expectedImpact) {
      return res.status(400).json({
        message: 'Please provide title, problem statement, domain, description, and expected impact'
      });
    }

    // Normalize input strings for duplicate detection
    const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normalizedProblem = problemStatement.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Duplicate idea prevention
    const existingIdea = await Idea.findOne({
      $or: [
        { normalizedTitle: normalizedTitle },
        { normalizedProblem: normalizedProblem }
      ]
    });

    if (existingIdea) {
      return res.status(400).json({
        message: 'A similar idea with this title or problem statement already exists'
      });
    }

    // Create idea
    const idea = await Idea.create({
      title,
      problemStatement,
      domain,
      description,
      technologies: Array.isArray(technologies) ? technologies : (technologies ? [technologies] : []),
      expectedImpact,
      status: status || 'Submitted',
      voteCount: 0,
      submittedBy: req.user._id
    });

    const populatedIdea = await Idea.findById(idea._id).populate('submittedBy', 'name email role');

    res.status(201).json(populatedIdea);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error creating idea' });
  }
};

// @desc    Get all ideas with search, filter, sort, pagination
// @route   GET /api/ideas
// @access  Public
const getIdeas = async (req, res) => {
  try {
    const { search, domain, status, sort, page, limit, submittedBy } = req.query;

    const query = {};

    // Filter by SubmittedBy User ID
    if (submittedBy) {
      query.submittedBy = submittedBy;
    }

    // Filter by Domain
    if (domain) {
      query.domain = { $regex: new RegExp(`^${domain.trim()}$`, 'i') };
    }

    // Filter by Status
    if (status) {
      query.status = { $regex: new RegExp(`^${status.trim()}$`, 'i') };
    }

    // Search query across title, problemStatement, and technologies
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { problemStatement: searchRegex },
        { technologies: searchRegex }
      ];
    }

    // Sorting logic
    let sortOption = { createdAt: -1 }; // default newest
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'votes' || sort === 'highest votes' || sort === 'highest_votes') {
      sortOption = { voteCount: -1, createdAt: -1 };
    }

    // Pagination logic
    const pageNum = parseInt(page, 10) > 0 ? parseInt(page, 10) : 1;
    const limitNum = parseInt(limit, 10) > 0 ? parseInt(limit, 10) : 10;
    const skip = (pageNum - 1) * limitNum;

    const totalIdeas = await Idea.countDocuments(query);
    const ideas = await Idea.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('submittedBy', 'name email role');

    const totalPages = Math.ceil(totalIdeas / limitNum) || 1;

    res.json({
      ideas,
      currentPage: pageNum,
      totalPages,
      totalIdeas,
      limit: limitNum
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error fetching ideas' });
  }
};

// @desc    Get single idea by ID
// @route   GET /api/ideas/:id
// @access  Public
const getIdeaById = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id).populate('submittedBy', 'name email role');

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    res.json(idea);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Idea not found (invalid ID format)' });
    }
    res.status(500).json({ message: error.message || 'Server error fetching idea' });
  }
};

// @desc    Update an existing idea
// @route   PUT /api/ideas/:id
// @access  Private (Owner or Admin)
const updateIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check ownership & admin authorization
    const authorId = idea.submittedBy._id ? idea.submittedBy._id.toString() : idea.submittedBy.toString();
    const userId = req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (authorId !== userId && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to modify this idea'
      });
    }

    const { title, problemStatement, domain, description, technologies, expectedImpact, status } = req.body;

    if (title) idea.title = title;
    if (problemStatement) idea.problemStatement = problemStatement;
    if (domain) idea.domain = domain;
    if (description) idea.description = description;
    if (technologies) idea.technologies = Array.isArray(technologies) ? technologies : [technologies];
    if (expectedImpact) idea.expectedImpact = expectedImpact;
    // Only administrators can change lifecycle status
    if (status && isAdmin) idea.status = status;

    const updatedIdea = await idea.save();
    const populatedIdea = await Idea.findById(updatedIdea._id).populate('submittedBy', 'name email role');

    res.json(populatedIdea);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Idea not found' });
    }
    res.status(500).json({ message: error.message || 'Server error updating idea' });
  }
};

// @desc    Delete an idea
// @route   DELETE /api/ideas/:id
// @access  Private (Owner or Admin)
const deleteIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check ownership & admin authorization
    const authorId = idea.submittedBy._id ? idea.submittedBy._id.toString() : idea.submittedBy.toString();
    const userId = req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (authorId !== userId && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to modify this idea'
      });
    }

    await Idea.deleteOne({ _id: idea._id });
    await Vote.deleteMany({ idea: idea._id });

    res.json({ message: 'Idea removed successfully' });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Idea not found' });
    }
    res.status(500).json({ message: error.message || 'Server error deleting idea' });
  }
};

// @desc    Vote for an idea
// @route   POST /api/ideas/:id/vote
// @access  Private
const voteIdea = async (req, res) => {
  try {
    // Admins cannot vote on proposals
    if (req.user && req.user.role === 'admin') {
      return res.status(403).json({ message: 'Admins are not permitted to vote on proposals' });
    }

    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user has already voted for this idea
    const existingVote = await Vote.findOne({
      user: req.user._id,
      idea: idea._id
    });

    if (existingVote) {
      return res.status(400).json({ message: 'You have already voted for this idea' });
    }

    // Record vote
    await Vote.create({
      user: req.user._id,
      idea: idea._id
    });

    // Dynamically update vote count
    const totalVotes = await Vote.countDocuments({ idea: idea._id });
    idea.voteCount = totalVotes;
    await idea.save();

    res.json({
      message: 'Vote recorded successfully',
      voteCount: idea.voteCount
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Idea not found' });
    }
    res.status(500).json({ message: error.message || 'Server error voting for idea' });
  }
};

module.exports = {
  createIdea,
  getIdeas,
  getIdeaById,
  updateIdea,
  deleteIdea,
  voteIdea
};
