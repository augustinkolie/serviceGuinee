const prisma = require('../config/prisma');

const createBooking = async (req, res) => {
    try {
        const { serviceId, date, bookingType, totalPrice } = req.body;

        const service = await prisma.service.findUnique({
            where: { id: serviceId },
        });

        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }

        const booking = await prisma.booking.create({
            data: {
                date: new Date(date),
                bookingType: (bookingType ? bookingType.toUpperCase() : 'INSTANT'),
                totalPrice: parseFloat(totalPrice),
                requesterId: req.user.id,
                providerId: service.providerId,
                serviceId: service.id,
                status: 'PENDING',
                location: req.body.location || 'Conakry', // Added location field required by schema
            },
        });

        res.status(201).json({ ...booking, _id: booking.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating booking' });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await prisma.booking.findMany({
            where: {
                OR: [
                    { requesterId: req.user.id },
                    { providerId: req.user.id },
                ],
            },
            include: {
                service: true,
                requester: { select: { name: true, email: true } },
                provider: { select: { name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
        });

        const bookingsWithId = bookings.map(b => ({ ...b, _id: b.id }));
        res.json(bookingsWithId);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching bookings' });
    }
};

const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const booking = await prisma.booking.findUnique({ where: { id } });

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is the provider
        if (booking.providerId !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized to update status' });
        }

        const updatedBooking = await prisma.booking.update({
            where: { id },
            data: { status: status.toUpperCase() },
        });

        res.json({ ...updatedBooking, _id: updatedBooking.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error updating booking' });
    }
};

module.exports = { createBooking, getMyBookings, updateBookingStatus };
