import mongoose from "mongoose";

const attendanceItemSchema = new mongoose.Schema(
    {
        id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "employee",
            required: true,
        },
        name: { type: String },
        employee_id: { type: String },
        allowance: { type: Number, default: 0 },
        basic: { type: Number, default: 0 },
        bonus: { type: Number, default: 0 },
        conveyance: { type: Number, default: 0 },
        deductions: { type: Number, default: 0 },
        hra: { type: Number, default: 0 },
        medical: { type: Number, default: 0 },
        other: { type: Number, default: 0 },
        tds: { type: Number, default: 0 },
        total_days: { type: Number, default: 0 },
        present_days: { type: Number, default: 0 },
    },
    { _id: false } // prevents extra ids inside array
);

const attendanceSchema = new mongoose.Schema(
    {
        month: {
            type: String, // e.g. "2025-12"
            required: true,
        },
        records: [attendanceItemSchema],
        payroll_status: { type: Boolean, default: false }
    },
    { timestamps: true }
);

attendanceSchema.index({ month: 1 }, { unique: true });

const Attendance = mongoose.model("attendance", attendanceSchema);

export { Attendance };