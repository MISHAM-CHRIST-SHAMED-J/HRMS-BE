import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    employee_id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    role: {
        type: String,
        required: true,
        trim: true,
    },
    department: {
        type: String,
        trim: true,
        default: "General",
    },
    date_of_joining: {
        type: Date,
        required: true,
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        required: true,
    },
    phone: {
        type: String,
        trim: true,
        unique: true,
        required: true,
    },
    uan: {
        type: String,
        trim: true,
    },
    basic: { type: Number, required: true },
    hra: { type: Number, default: 0 },
    conveyance: { type: Number, default: 0 },
    medical: { type: Number, default: 0 },
    other: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
}, { timestamps: true });

const Employee = mongoose.model("employee", employeeSchema);

export { Employee };