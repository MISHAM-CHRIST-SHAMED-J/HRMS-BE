import { Attendance } from "../model/AttendanceModel.js";
import { Employee } from "../model/EmployeeModel.js";

const getattendance = async (req, res) => {
    try {
        const { month } = req.query;
        const attendance = await Attendance.findOne({ month })

        if (attendance) {
            if (attendance?.payroll_status) {
                return res.status(400).json({
                    message: "This month’s payroll is finalized. Attendance are locked.",
                    status: false,
                });
            } else {
                return res.status(200).json({
                    data: attendance?.records,
                    isEdit: attendance?._id,
                    message: "Attendance fetched successfully",
                    status: true,
                });
            }
        }

        const employees = await Employee.find();

        if (employees.length === 0) {
            return res.status(400).json({
                message: "No employee found",
            });
        }

        const totalDays = new Date(month + "-01");
        const daysInMonth = new Date(
            totalDays.getFullYear(),
            totalDays.getMonth() + 1,
            0
        ).getDate();

        const response = employees?.map(emp => ({
            employee_id: emp.employee_id,
            id: emp._id,
            name: emp.name,
            total_days: daysInMonth,
            present_days: 0,
            allowance: 0,
            bonus: 0,
            deduction: 0,
            tds: 0,
            basic: emp.basic,
            hra: emp.hra,
            conveyance: emp.conveyance,
            medical: emp.medical,
            other: emp.other,
        }));

        res.status(200).json({
            data: response,
            message: "Attendance fetched successfully",
            status: true,
        });

    } catch (error) {
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
}

const addattendance = async (req, res) => {
    try {
        await Attendance.create(req.body);
        res.status(200).json({
            message: "Attendance created successfully.",
        });
    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            return res
                .status(400)
                .json({ message: `${field.toUpperCase()} already exists.` });
        }
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

const updateattendance = async (req, res) => {
    try {
        let { id } = req.query;
        await Attendance.updateOne(
            { _id: id },
            {
                $set: {
                    records: req.body
                },
            }
        );
        res.status(200).json({
            message: "Attendance updated successfully",
            status: true,
        });
    } catch (error) {
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

export { getattendance, addattendance, updateattendance }