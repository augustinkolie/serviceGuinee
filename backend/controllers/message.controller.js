const prisma = require('../config/prisma');

const sendMessage = async (req, res) => {
    try {
        const { recipientId, content, type } = req.body;

        const message = await prisma.message.create({
            data: {
                senderId: req.user.id,
                recipientId,
                content,
                type: (type ? type.toUpperCase() : 'TEXT'),
                updatedAt: new Date(),
            },
        });

        res.status(201).json({ ...message, _id: message.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getMyMessages = async (req, res) => {
    try {
        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    { senderId: req.user.id },
                    { recipientId: req.user.id },
                ],
            },
            include: {
                sender: { select: { name: true, profileImage: true } },
                recipient: { select: { name: true, profileImage: true } },
            },
            orderBy: { createdAt: 'desc' },
        });

        const messagesWithId = messages.map(m => ({ ...m, _id: m.id }));
        res.json(messagesWithId);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { sendMessage, getMyMessages };
