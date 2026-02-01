const prisma = require('../config/prisma');

const getWallet = async (req, res) => {
    try {
        let wallet = await prisma.wallet.findUnique({
            where: { userId: req.user.id },
            include: {
                transactions: {
                    orderBy: { date: 'desc' },
                    take: 10,
                },
            },
        });

        if (!wallet) {
            wallet = await prisma.wallet.create({
                data: { userId: req.user.id },
                include: { transactions: true },
            });
        }

        const walletWithId = {
            ...wallet,
            _id: wallet.id,
            transactions: wallet.transactions.map(t => ({ ...t, _id: t.id }))
        };

        res.json(walletWithId);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deposit = async (req, res) => {
    try {
        const { amount, description } = req.body;

        const result = await prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.update({
                where: { userId: req.user.id },
                data: { balance: { increment: parseFloat(amount) } },
            });

            const transaction = await tx.walletTransaction.create({
                data: {
                    walletId: wallet.id,
                    amount: parseFloat(amount),
                    type: 'DEPOSIT',
                    description: description || 'Dépôt',
                    status: 'COMPLETED',
                },
            });

            return { wallet, transaction };
        });

        res.json({
            wallet: { ...result.wallet, _id: result.wallet.id },
            transaction: { ...result.transaction, _id: result.transaction.id }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getWallet, deposit };
