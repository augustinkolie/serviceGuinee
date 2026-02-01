const prisma = require('../config/prisma');

const createService = async (req, res) => {
    try {
        const { title, description, category, price, location, latitude, longitude } = req.body;

        const service = await prisma.service.create({
            data: {
                title,
                description,
                category,
                price: parseFloat(price),
                location,
                latitude: latitude ? parseFloat(latitude) : null,
                longitude: longitude ? parseFloat(longitude) : null,
                providerId: req.user.id,
                images: req.files ? req.files.map(file => file.path) : [],
            },
        });

        res.status(201).json({ ...service, _id: service.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating service' });
    }
};

const getServices = async (req, res) => {
    try {
        const { category, search } = req.query;

        const where = {};
        if (category) where.category = category;
        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }

        const services = await prisma.service.findMany({
            where,
            include: {
                provider: {
                    select: { name: true, profileImage: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        const servicesWithId = services.map(s => ({ ...s, _id: s.id }));
        res.json(servicesWithId);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching services' });
    }
};

module.exports = { createService, getServices };
