import express from "express";
import { addemployee, deleteemployee, getallempdropdown, getallemployee, getemployee, updateemployee } from "../controller/EmployeeController.js";
import { addattendance, getattendance, updateattendance } from "../controller/AttendanceController.js";
import { createmonthlypayslips, getattendanceforpayroll, getpayslip } from "../controller/PayrollController.js";

const router = express.Router();

//*******Employee*******/
router.post("/addemployee", addemployee);
router.patch("/updateemployee", updateemployee);
router.get("/getemployee", getemployee);
router.get("/getallemployee", getallemployee);
router.get("/getallempdropdown", getallempdropdown);
router.patch("/deleteemployee", deleteemployee);

//*******Employee*******/
router.get("/getattendance", getattendance);
router.post("/addattendance", addattendance);
router.patch("/updateattendance", updateattendance);

//*******Payroll*******/
router.get("/getattendanceforpayroll", getattendanceforpayroll);
router.post("/createmonthlypayslips", createmonthlypayslips);
router.get("/getpayslip", getpayslip);


export default router;