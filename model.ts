import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true // hashed with bcrypt
    },
    role: {
        type: String,
        enum: ["teacher", "student"],
        default: "student" // default role
    }
}, {
    timestamps: true // Automatically manage createdAt and updatedAt fields
});
export const userModel = mongoose.model("Users", userSchema);

const classSchema = new mongoose.Schema({
    className: {
        type: String,
        required: true,
        trim: true
    },
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    studentIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users"
    }]
}, {
    timestamps: true // Automatically manage createdAt and updatedAt fields
});
export const classModel = mongoose.model("Classes", classSchema);

const attendanceSchema = new mongoose.Schema({
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Classes",
        required: true
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    status: {
        type: String,
        enum: ["present", "absent"],
        required: true
    }
});
export const attendanceModel = mongoose.model("Attendance", attendanceSchema);