export interface CompanySettings {
  attendance: {
    shiftStartTime: string;
    shiftEndTime: string;
    gracePeriodMinutes: number;
    halfDayThresholdHours: number;
  };
  payslips: {
    currency: string;
    basicSalaryPercentage: number;
    hraPercentage: number;
  };
  leave: {
    annualLeavesAllowed: number;
    sickLeavesAllowed: number;
  };
  branding: {
    primaryColor: string;
    companyLogoUrl: string;
  };
  office: {
    timezone: string;
    workingDays: string[];
  };
}

export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  attendance: {
    shiftStartTime: "09:00",
    shiftEndTime: "18:00",
    gracePeriodMinutes: 15,
    halfDayThresholdHours: 4,
  },
  payslips: {
    currency: "USD",
    basicSalaryPercentage: 40,
    hraPercentage: 20,
  },
  leave: {
    annualLeavesAllowed: 20,
    sickLeavesAllowed: 10,
  },
  branding: {
    primaryColor: "#4f46e5",
    companyLogoUrl: "",
  },
  office: {
    timezone: "UTC",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
};
