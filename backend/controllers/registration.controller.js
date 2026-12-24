import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

// Register Student
export const registerStudent = async (req, res) => {
    try {
        const {
            studentName,
            rollNumber,
            email,
            department,
            eventId
        } = req.body;

        if (!studentName || !rollNumber ||
            !email || !department || !eventId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event does not exist"
            });
        }

        const existing = await Registration.findOne({
            rollNumber,
            eventId
        });

        if (existing) {
            return res.status(400).json({
                message: "Already registered"
            });
        }

        const count = await Registration.countDocuments({
            eventId
        });

        if (count >= event.maxParticipants) {
            return res.status(400).json({
                message: "Event is full"
            });
        }

        const registration = await Registration.create(
            req.body
        );

        res.status(201).json(registration);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get All Registrations
export const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration
            .find()
            .populate("eventId");

        res.json(registrations);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};