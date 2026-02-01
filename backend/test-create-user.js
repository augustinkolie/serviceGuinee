const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
    try {
        const data = {
            name: "Test User",
            firstName: "Test",
            lastName: "User",
            email: "test_" + Date.now() + "@example.com",
            password: "hashed_password",
            role: "PROVIDER",
            phoneNumber: "123456789",
            profession: "Electrician"
        };

        console.log('Attempting to create user with data:', JSON.stringify(data, null, 2));
        const user = await prisma.user.create({ data });
        console.log('SUCCESS: User created with ID:', user.id);
    } catch (error) {
        console.error('FAILURE during user creation:');
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

test();
