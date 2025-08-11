const {
    GetMydata,
    UpdateMyData,
    DeleteMyData,
    BOR,
    GetAllMyBOR,
    GetABOR,
    CancelMyBOR,
} = require('../controller/user.controller');
const { User } = require('../model/user.model');
const House = require('../model/house.model');
const HAR = require('../model/renting_buying.model');

// Mock the models
jest.mock('../model/user.model', () => ({
    User: {
        findById: jest.fn(),
        findByIdAndUpdate: jest.fn(),
        findByIdAndDelete: jest.fn(),
    },
}));
jest.mock('../model/house.model');
jest.mock('../model/renting_buying.model');

describe('User Controller', () => {
    let req, res;

    beforeEach(() => {
        jest.clearAllMocks();
        req = {
            params: { id: 'mockBookingId' },
            body: {},
            auth: { id: 'mockUserId' }, // Mock authenticated user
        };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
    });

    describe('GetMydata', () => {
        it('should return the authenticated user data', async () => {
            const mockUser = { _id: 'mockUserId', name: 'Test User' };
            User.findById.mockResolvedValue(mockUser);
            await GetMydata(req, res);
            expect(User.findById).toHaveBeenCalledWith('mockUserId');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ user: mockUser });
        });

        it('should return 404 if user not found', async () => {
            User.findById.mockResolvedValue(null);
            await GetMydata(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'user not found' });
        });
    });

    describe('UpdateMyData', () => {
        it('should update the authenticated user data', async () => {
            req.body = { username: 'newUsername' };
            const updatedUser = { _id: 'mockUserId', username: 'newUsername' };
            User.findByIdAndUpdate.mockResolvedValue(updatedUser);
            await UpdateMyData(req, res);
            expect(User.findByIdAndUpdate).toHaveBeenCalledWith('mockUserId', req.body, { new: true });
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'user updated', user: updatedUser });
        });
    });

    describe('BOR (Book or Rent)', () => {
        beforeEach(() => {
            req.body = {
                operation: 'renting',
                houseID: 'mockHouseId',
                SellerID: 'mockSellerId',
                startDate: new Date(),
                endDate: new Date(),
            };
        });

        it('should create a renting booking successfully', async () => {
            House.findById.mockResolvedValue({ _id: 'mockHouseId' });
            HAR.findOne.mockResolvedValue(null); // Not already booked
            HAR.create.mockResolvedValue({ _id: 'newBookingId', operation: 'renting' });

            await BOR(req, res);

            expect(House.findById).toHaveBeenCalledWith('mockHouseId');
            expect(HAR.findOne).toHaveBeenCalled();
            expect(HAR.create).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Booking created' }));
        });

        it('should create a buying booking successfully', async () => {
            req.body.operation = 'buying';
            House.findById.mockResolvedValue({ _id: 'mockHouseId' });
            HAR.findOne.mockResolvedValue(null);
            HAR.create.mockResolvedValue({ _id: 'newBookingId', operation: 'buying' });

            await BOR(req, res);

            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Booking created', operation: 'buying' }));
        });

        it('should return 404 if house does not exist', async () => {
            House.findById.mockResolvedValue(null);
            await BOR(req, res);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: "this house doesn't exist" });
        });

        it('should return 409 if house is already booked', async () => {
            House.findById.mockResolvedValue({ _id: 'mockHouseId' });
            HAR.findOne.mockResolvedValue({ _id: 'existingBooking' }); // Already booked
            await BOR(req, res);
            expect(res.status).toHaveBeenCalledWith(409);
            expect(res.json).toHaveBeenCalledWith({ message: 'This house is already booked' });
        });

        it('should return 400 for an invalid operation type', async () => {
            req.body.operation = 'invalid_operation';
            House.findById.mockResolvedValue({ _id: 'mockHouseId' });
            await BOR(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ message: 'Invalid operation type' });
        });
    });

    describe('CancelMyBOR', () => {
        it('should be implemented', () => {
            // This test is a placeholder. The function is currently empty.
            expect(CancelMyBOR).toBeDefined();
        });
    });
});