
export function calculatePayslips(employees = []) {
    return employees?.map(emp => {
        const {
            allowance = 0,
            basic = 0,
            bonus = 0,
            conveyance = 0,
            deductions = 0,
            hra = 0,
            medical = 0,
            other = 0,
            tds = 0,
            total_days = 0,
            present_days = 0,
        } = emp;

        // ---- ADJUSTMENT FACTOR ----
        const factor = present_days / total_days;

        // ---- ADJUSTED EARNINGS ----
        const adjBasic = basic * factor;
        const adjHRA = hra * factor;
        const adjConveyance = conveyance * factor;
        const adjMedical = medical * factor;
        const adjOther = other * factor;

        // ---- GROSS ----
        const gross =
            adjBasic + adjHRA + adjConveyance + adjMedical + adjOther;

        // ---- PF (12% but capped at ₹1800) ----
        const employerPF = adjBasic > 15000 ? 1800 : adjBasic * 0.12;
        const employeePF = adjBasic > 15000 ? 1800 : adjBasic * 0.12;

        // ---- ESIC ----
        const employerESI = gross < 21000 ? gross * 0.0325 : 0;
        const employeeESI = gross < 21000 ? gross * 0.0075 : 0;

        // ---- TOTAL DEDUCTIONS ----
        const totalDeductions =
            Number(tds) +
            Number(deductions) +
            employeeESI +
            employeePF;

        // ---- NET SALARY ----
        const netSalary =
            gross + Number(bonus) + Number(allowance) - totalDeductions;
        const fx = (num) => Number(num.toFixed(2));
        return {
            // ID
            id: emp?.employee_id,
            name: emp?.name,
            employee_id: emp?.id,
            bonus: emp?.bonus,
            allowance: emp?.allowance,
            present_days: emp?.present_days,
            total_days: emp?.total_days,
            deductions,
            tds,
            // Earnings
            adj_basic: fx(adjBasic),
            adj_hra: fx(adjHRA),
            adj_conveyance: fx(adjConveyance),
            adj_medical: fx(adjMedical),
            adj_other: fx(adjOther),
            gross: fx(gross),

            // Employer contribution
            employer_PF: fx(employerPF),
            employer_ESI: fx(employerESI),

            // Employee deduction
            employee_PF: fx(employeePF),
            employee_ESI: fx(employeeESI),

            total_deductions: fx(totalDeductions),
            net_salary: fx(netSalary),
        };
    });
}
