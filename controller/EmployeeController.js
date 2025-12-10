import { Employee } from "../model/EmployeeModel.js";

const addemployee = async (req, res) => {
    try {
        let { formData } = req.body;
        await Employee.create(formData);
        res.status(200).json({
            message: "Employee added successfully.",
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

const updateemployee = async (req, res) => {
    try {
        let { id } = req.query;
        let { formData } = req.body;

        await Employee.updateOne(
            { _id: id },
            {
                $set: {
                    ...formData,
                },
            }
        );
        res.status(200).json({
            message: "Employee updated successfully",
            status: true,
        });
    } catch (error) {
        console.log(error);
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

const getemployee = async (req, res) => {
    try {
        let { id } = req.query;
        const results = await Employee.findOne({ status: true, _id: id }).lean()
        if (results) {
            res.status(200).json({
                message: "Employee fetched successfully.",
            });
        } else {
            res.status(200).json({
                message: "No employee found.",
            });
        }

    } catch (error) {
        console.log(error);
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

const getallemployee = async (req, res) => {
    try {
        const results = await Employee.find({ status: true }).sort({ createdAt: -1 }).lean()
        if (!results) {
            res
                .status(200)
                .json({ message: "No employee found, Add new employee." });
        } else {
            res.status(200).json({
                message: "Data fetched successfully.",
                data: results,
            });
        }
    } catch (error) {
        console.log(error);
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

const getallempdropdown = async (req, res) => {
    try {
        const results = await Employee.find({ status: true }).select("name employee_id").sort({ createdAt: -1 }).lean()
        if (!results) {
            res
                .status(200)
                .json({ message: "No employee found, Add new employee." });
        } else {
            let reorder = results.map(item => ({
                ...item,
                value: item?._id,
                label: item?.name
            }));

            res.status(200).json({
                message: "Data fetched successfully.",
                data: reorder,
            });
        }
    } catch (error) {
        console.log(error);
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

const deleteemployee = async (req, res) => {
    try {
        let { id } = req.query;
        await Employee.updateOne(
            { _id: id },
            { $set: { status: false } }
        );
        res.status(200).json({
            message: "Employee deleted successfully.",
        });
    } catch (error) {
        console.log(error);
        res
            .status(500)
            .json({ message: "Something went wrong, please try again!" });
    }
};

export { addemployee, updateemployee, getallemployee, getemployee, deleteemployee, getallempdropdown }