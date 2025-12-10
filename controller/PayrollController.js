import { Attendance } from "../model/AttendanceModel.js";
import { calculatePayslips } from "../utility/salary_calculation.js";
import { Payslip } from "../model/PayslipModel.js";
import mongoose from "mongoose";

const getattendanceforpayroll = async (req, res) => {
    try {
        const { month } = req.query;
        const attendance = await Attendance.findOne({ month }).lean()

        if (attendance) {
            const result = calculatePayslips(attendance?.records)
            res.status(200).json({
                data: result,
                message: "Employee details fetched successfully",
                status: true,
            });
        } else {
            res.status(400).json({
                message: "No attendance records were found for this month.",
                status: false,
            });
        }


    } catch (error) {
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
}


const createmonthlypayslips = async (req, res) => {
    const { month } = req.query;
    const { payslips } = req.body;

    if (!month || !payslips || !Array.isArray(payslips)) {
        return res.status(400).json({ message: "Error creating payslips, Please check and try again." });
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {

        for (const slip of payslips) {
            const exists = await Payslip.findOne({
                employee_id: slip.employee_id,
                month,
            }).session(session);

            if (exists) {
                continue;
            }

            await Payslip.create(
                [
                    {
                        month,
                        ...slip
                    }
                ],
                { session }
            );
        }

        await Attendance.updateOne(
            { month },
            { $set: { payroll_status: true } }
        ).session(session);


        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            message: "Payroll processed successfully.",
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();

        console.error(error);
        res.status(500).json({
            message: "Payroll failed!, Try again",
        });
    }
};

const getpayslip = async (req, res) => {
    const { month, id } = req.query;

    if (!month || !id) {
        return res.status(400).json({ message: "Error getting payslips, Please check and try again." });
    }

    try {
        let result = await Payslip.findOne({ month, employee_id: id }).populate("employee_id", "name employee_id role department uan ").lean()
        res.status(200).json({
            data: result || {},
            message: "Payroll fetched successfully.",
        });
    } catch (error) {
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

export { getattendanceforpayroll, createmonthlypayslips, getpayslip }