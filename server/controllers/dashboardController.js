import Application from "../models/Application.js";

// @desc    Get dashboard application statistics for logged-in user
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res, next) => {
    try {
        const statusCounts = await Application.aggregate([
            { $match: { user: req.user._id } },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const stats = {
            total: 0,
            applied: 0,
            shortlisted: 0,
            interview: 0,
            selected: 0,
            rejected: 0
        };

        for (const item of statusCounts) {
            const key = item._id.toLowerCase();
            if (key in stats) {
                stats[key] = item.count;
            }
            stats.total += item.count;
        }

        const recentApplications = await Application.find({ user: req.user._id })
            .sort({ appliedDate: -1, createdAt: -1 })
            .limit(5);

        res.status(200).json({
            success: true,
            stats,
            recentApplications
        });
    } catch (error) {
        next(error);
    }
};
