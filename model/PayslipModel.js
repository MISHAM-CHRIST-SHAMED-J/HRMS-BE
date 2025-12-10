import mongoose from "mongoose";

const PayslipSchema = new mongoose.Schema(
    {
        employee_id: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            index: true,
            ref: "employee"
        },

        name: {
            type: String,
            required: true,
        },

        month: {
            type: String, // format: "2025-01"
            required: true,
            index: true,
        },

        present_days: {
            type: Number,
            required: true,
        },

        total_days: {
            type: Number,
            required: true,
            default: 30,
        },

        // ---------- ADJUSTED EARNINGS ----------
        adj_basic: { type: Number, required: true },
        adj_hra: { type: Number, required: true },
        adj_conveyance: { type: Number, required: true },
        adj_medical: { type: Number, required: true },
        adj_other: { type: Number, required: true },

        // ---------- EARNING ADDONS ----------
        bonus: { type: Number, required: true, default: 0 },
        allowance: { type: Number, required: true, default: 0 },

        // ---------- GROSS ----------
        gross: { type: Number, required: true },

        // ---------- DEDUCTIONS ----------
        employee_PF: { type: Number, required: true },
        employer_PF: { type: Number, required: true },

        employee_ESI: { type: Number, required: true },
        employer_ESI: { type: Number, required: true },

        tds: { type: Number, default: 0 },
        deductions: { type: Number, default: 0 },

        total_deductions: { type: Number, required: true },

        // ---------- NET ----------
        net_salary: { type: Number, required: true },
    },
    {
        timestamps: true,
    }
);

// Ensure NO duplicate payslips per employee per month
PayslipSchema.index(
    { employee_id: 1, month: 1 },
    { unique: true }
);

const Payslip = mongoose.model("payslip", PayslipSchema);

export { Payslip }
