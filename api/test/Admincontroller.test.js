const bcrypt = require('bcrypt');
const {
    GetAllUsers,
    GetUser,
    UpdateUser,
    DeleteUser,
    PrivilageAccess,
} = require('../controller/admin.controller');
const { User } = require('../model/user.model');

// Mock the user model
jest.mock('../model/user.model', () => ({
    User: {
        find: jest.fn(),
        findById: jest.fn(),
        findByIdAndUpdate: jest.fn(),
        findByIdAndDelete: jest.fn(),
    },
}));

// Mock bcrypt
jest.mock('bcrypt', () => ({
    genSalt: jest.fn(),
    hash: jest.fn(),
}));

describe('Admin Controller', () => {
    let req, res;

    beforeEach(() => {
        // Reset mocks and request/response objects before each test
        jest.clearAllMocks();
        req = {
            params: { id: 'mockUserId' },
            body: {},
        };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
    });

    describe('GetAllUsers', () => {
        it('should return all users with a 200 status', async () => {
            const mockUsers = [{ name: 'User One' }, { name: 'User Two' }];
            User.find.mockResolvedValue(mockUsers);
            await GetAllUsers(req, res);
            expect(User.find).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockUsers);
        });

        it('should return a 404 status if no users are found', async () => {
            User.find.mockResolvedValue(null);
            await GetAllUsers(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'no users found' });
        });
    });

    describe('GetUser', () => {
        it('should return a single user with a 200 status', async () => {
            const mockUser = { _id: 'mockUserId', name: 'Test User' };
            User.findById.mockResolvedValue(mockUser);
            await GetUser(req, res);
            expect(User.findById).toHaveBeenCalledWith('mockUserId');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockUser);
        });

        it('should return a 404 status if the user is not found', async () => {
            User.findById.mockResolvedValue(null);
            await GetUser(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'user not found' });
        });
    });

    describe('UpdateUser', () => {
        it('should update a user and return the updated document', async () => {
            req.body = { username: 'newUsername' };
            const updatedUser = { _id: 'mockUserId', username: 'newUsername' };
            User.findByIdAndUpdate.mockResolvedValue(updatedUser);

            await UpdateUser(req, res);

            expect(User.findByIdAndUpdate).toHaveBeenCalledWith(
                'mockUserId',
                { $set: { username: 'newUsername' } },
                { new: true, runValidators: true }
            );
            expect(bcrypt.hash).not.toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'User updated successfully', user: updatedUser });
        });

        it('should update a user and hash the password if provided', async () => {
            req.body = { username: 'newUsername', password: 'newPassword123' };
            bcrypt.genSalt.mockResolvedValue(10);
            bcrypt.hash.mockResolvedValue('hashedPassword');
            const updatedUser = { _id: 'mockUserId', username: 'newUsername', password: 'hashedPassword' };
            User.findByIdAndUpdate.mockResolvedValue(updatedUser);

            await UpdateUser(req, res);

            expect(bcrypt.hash).toHaveBeenCalledWith('newPassword123', 10);
            expect(User.findByIdAndUpdate).toHaveBeenCalledWith(
                'mockUserId',
                { $set: { username: 'newUsername', password: 'hashedPassword' } },
                { new: true, runValidators: true }
            );
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'User updated successfully', user: updatedUser });
        });

        it('should return a 404 status if the user to update is not found', async () => {
            req.body = { username: 'newUsername' };
            User.findByIdAndUpdate.mockResolvedValue(null);
            await UpdateUser(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
        });
    });

    describe('DeleteUser', () => {
        it('should delete a user and return a success message', async () => {
            const deletedUser = { _id: 'mockUserId' };
            User.findByIdAndDelete.mockResolvedValue(deletedUser);
            await DeleteUser(req, res);
            expect(User.findByIdAndDelete).toHaveBeenCalledWith('mockUserId');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'user deleted', user: deletedUser });
        });

        it('should return a 404 status if the user to delete is not found', async () => {
            User.findByIdAndDelete.mockResolvedValue(null);
            await DeleteUser(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'user not found' });
        });
    });

    describe('PrivilageAccess', () => {
        it('should change a user role and save the user', async () => {
            const mockUser = { _id: 'mockUserId', role: 'user', save: jest.fn().mockResolvedValue(true) };
            req.body.role = 'seller';
            User.findById.mockResolvedValue(mockUser);

            await PrivilageAccess(req, res);

            expect(mockUser.role).toBe('seller');
            expect(mockUser.save).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'Role updated successfully', role: 'seller' });
        });

        it('should return a 401 if the role is invalid', async () => {
            const mockUser = { _id: 'mockUserId', role: 'user', save: jest.fn() };
            req.body.role = 'invalidRole';
            User.findById.mockResolvedValue(mockUser);

            await PrivilageAccess(req, res);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(res.json).toHaveBeenCalledWith({ message: "This role doesn't exist" });
        });
    });
});