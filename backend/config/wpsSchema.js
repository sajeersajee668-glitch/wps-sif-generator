const WPS_COLUMNS = [
  "Salary Month",
  "MOL ID",
  "Routing Code",
  "ACCOUNT NO",
  "Employee Name",
  "Person ID",
  "Leave Days",
  "Fixed Amt",
  "Variable Amt",
  "Total",
  "Remarks",
];

const COLUMN_ALIASES = {
  "Salary Month": ["Salary Month", "SalaryMonth", "Salary Month", "Month", "Payroll Month"],
  "MOL ID": ["MOL ID", "MOLID", "MOL Id", "MOL_Id"],
  "Routing Code": ["Routing Code", "RoutingCode", "Bank Code", "Routing"],
  "ACCOUNT NO": ["ACCOUNT NO", "Account No", "AccountNumber", "AccountNo", "ACCOUNTNO"],
  "Employee Name": ["Employee Name", "EmployeeName", "Name", "Full Name", "FullName"],
  "Person ID": ["Person ID", "PersonID", "ID", "Person_Id"],
  "Leave Days": ["Leave Days", "LeaveDays", "Leaves"],
  "Fixed Amt": ["Fixed Amt", "FixedAmt", "Fixed Amount", "FixedAmount"],
  "Variable Amt": ["Variable Amt", "VariableAmt", "Variable Amount", "VariableAmount"],
  "Total": ["Total", "Amount", "Pay Total", "Total Amount"],
  "Remarks": ["Remarks", "Notes", "Comment", "Comments"],
};

module.exports = {
  WPS_COLUMNS,
  COLUMN_ALIASES,
};
