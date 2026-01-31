const prisma = require('../config/prisma');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const activeUsers = await prisma.user.count({ where: { isActive: true } });
    
    const usersByRole = await prisma.user.groupBy({
      by: ['role'],
      _count: { role: true }
    });

    const recentUsers = await prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    const roleDistribution = usersByRole.reduce((acc, item) => {
      acc[item.role] = item._count.role;
      return acc;
    }, {});

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        roleDistribution
      },
      recentUsers
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
};

const getPermissions = async (req, res) => {
  try {
    const rolePermission = await prisma.rolePermission.findUnique({
      where: { role: req.user.role }
    });

    res.json({ 
      role: req.user.role,
      permissions: rolePermission?.permissions || []
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch permissions' });
  }
};

module.exports = { getDashboardStats, getPermissions };
