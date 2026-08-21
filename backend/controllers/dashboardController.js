const Idea = require('../models/Idea');
const Vote = require('../models/Vote');

// @desc    Get public/basic dashboard statistics
// @route   GET /api/dashboard/statistics
// @access  Public
const getStatistics = async (req, res) => {
  try {
    const totalIdeas = await Idea.countDocuments();
    const submitted = await Idea.countDocuments({ status: 'Submitted' });
    const underReview = await Idea.countDocuments({ status: 'Under Review' });
    const approved = await Idea.countDocuments({ status: 'Approved' });
    const prototype = await Idea.countDocuments({ status: 'Prototype' });
    const implemented = await Idea.countDocuments({ status: 'Implemented' });
    const totalVotes = await Vote.countDocuments();

    res.json({
      totalIdeas,
      submitted,
      underReview,
      approved,
      prototype,
      implemented,
      totalVotes
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error fetching statistics' });
  }
};

// @desc    Get detailed admin dashboard data (KPIs, status & domain charts, top voted, recent submissions)
// @route   GET /api/dashboard/admin
// @access  Private (Admin Only)
const getAdminDashboardData = async (req, res) => {
  try {
    const totalIdeas = await Idea.countDocuments();
    const submitted = await Idea.countDocuments({ status: 'Submitted' });
    const underReview = await Idea.countDocuments({ status: 'Under Review' });
    const approved = await Idea.countDocuments({ status: 'Approved' });
    const prototype = await Idea.countDocuments({ status: 'Prototype' });
    const implemented = await Idea.countDocuments({ status: 'Implemented' });
    const totalVotes = await Vote.countDocuments();

    // Status distribution for chart
    const statusDistribution = [
      { name: 'Submitted', value: submitted, color: '#f59e0b' },
      { name: 'Under Review', value: underReview, color: '#6366f1' },
      { name: 'Approved', value: approved, color: '#10b981' },
      { name: 'Prototype', value: prototype, color: '#f97316' },
      { name: 'Implemented', value: implemented, color: '#2563eb' }
    ];

    // Domain distribution for chart
    const domainCounts = await Idea.aggregate([
      { $group: { _id: '$domain', count: { $sum: 1 } } }
    ]);
    const domainMap = {};
    domainCounts.forEach((item) => {
      if (item._id) domainMap[item._id] = item.count;
    });

    const domainsList = ['Technology', 'Healthcare', 'Education', 'Environment', 'Social Innovation'];
    const domainDistribution = domainsList.map((dom) => ({
      domain: dom,
      count: domainMap[dom] || 0
    }));

    // Top voted ideas (horizontal bar chart / list)
    const topVoted = await Idea.find()
      .sort({ voteCount: -1, createdAt: -1 })
      .limit(5)
      .populate('submittedBy', 'name email role')
      .select('title domain status voteCount expectedImpact submittedBy createdAt');

    // Recent submissions (newest first)
    const recentSubmissions = await Idea.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .populate('submittedBy', 'name email role')
      .select('title domain status voteCount problemStatement submittedBy createdAt');

    res.json({
      statistics: {
        totalIdeas,
        submitted,
        underReview,
        approved,
        prototype,
        implemented,
        totalVotes
      },
      statusDistribution,
      domainDistribution,
      topVoted,
      recentSubmissions
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error fetching admin dashboard data' });
  }
};

module.exports = {
  getStatistics,
  getAdminDashboardData
};
