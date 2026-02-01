const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');

const getProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                phoneNumber: true,
                address: true,
                profileImage: true,
                bio: true,
            },
        });
        res.json({ ...user, _id: user.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { name, phoneNumber, address, bio } = req.body;

        const updateData = { name, phoneNumber, address, bio };
        if (req.file) {
            updateData.profileImage = req.file.path;
        }

        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: updateData,
        });

        res.json({ ...user, _id: user.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getProfile, updateProfile };
