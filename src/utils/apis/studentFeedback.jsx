import { Axios } from "../Axios/Index";

// EasyFee student feedback API (base URL comes from src/utils/Axios/Index.jsx).
export const STUDENT_FEEDBACK_ENDPOINTS = {
  login: "/auth/studentFeedbackLogin",
  add: "/feedback/add",
};

// Answer text EasyFee expects. Its GPA calculator depends on these exact values.
const OPTIONS = {
  frequency: ["Every Class", "Most Of The Classes", "Rarely", "Never"],
  yesNo: ["Yes", "No"],
  quality: ["Excellent", "Good", "Average", "Fair"],
  uptime: ["No Issues", "Reported And Resolved", "Delayed Resolution", "Not Resolved"],
};

// form field -> EasyFee field
const FIELDS = [
  { form: "punctuality", api: "punctuality", options: "frequency" },
  { form: "bookUtilization", api: "book_utilization", options: "frequency" },
  { form: "courseCoverage", api: "course_coverage", options: "yesNo", formDetails: "courseCoverageDetailIfNo", apiDetails: "course_coverage_details" },
  { form: "clearingDoubt", api: "clearing_doubt", options: "quality", formDetails: "clearingDoubtDetailIfNo", apiDetails: "clearing_doubts_details" },
  { form: "examsAssignments", api: "exam_assignment", options: "yesNo", formDetails: "examsAssignmentsDetailIfNo", apiDetails: "exam_assignment_details" },
  { form: "studentAppraisalReports", api: "student_appraisal_report", options: "yesNo", formDetails: "studentAppraisalReportsDetailIfNo", apiDetails: "student_appraisal_report_details" },
  { form: "technicalSupport", api: "technical_support", options: "quality", formDetails: "technicalSupportDetailIfNo", apiDetails: "technical_support_details" },
  { form: "computerUptime", api: "computer_uptime", options: "uptime", formDetails: "computerUptimeDetailIfNo", apiDetails: "computer_uptime_details" },
];

// "Most of  the classes" / "Most Of The Classes" and "NoIssues" / "No Issues" match the same option.
const normalise = (value) => String(value ?? "").toLowerCase().replace(/[^a-z]/g, "");

const toOptionText = (value, optionSet, field) => {
  const match = OPTIONS[optionSet].find((option) => normalise(option) === normalise(value));
  if (!match) throw new Error(`Unknown answer "${value}" for ${field}`);
  return match;
};

/** Converts the feedback form values to the exact EasyFee payload. Empty optional fields are left out. */
export const toFeedbackPayload = (values, studentId) => {
  const payload = { student_id: studentId };
  FIELDS.forEach(({ form, api, options, formDetails, apiDetails }) => {
    payload[api] = toOptionText(values[form], options, api);
    const details = formDetails ? String(values[formDetails] ?? "").trim() : "";
    if (details) payload[apiDetails] = details;
  });
  const remarks = String(values.remarks ?? "").trim();
  if (remarks) payload.remarks = remarks;
  return payload;
};

/** 422 { message: "Feedback already submitted for this month." } */
export const isAlreadySubmitted = (error) =>
  error?.response?.status === 422 &&
  /already submitted/i.test(String(error?.response?.data?.message || ""));

/** First message of a Laravel validation error ({ message, errors: { field: [msg] } }). */
export const firstErrorMessage = (error) => {
  const data = error?.response?.data;
  if (data?.errors && typeof data.errors === "object") {
    const first = Object.values(data.errors)[0];
    if (Array.isArray(first) && first.length) return String(first[0]);
  }
  return data?.message || null;
};

export const STUDENT_FEEDBACK = {
  /** Returns { token, user } with user in the shape the app already uses. */
  login: async (studentId, password) => {
    const { data } = await Axios.post(
      STUDENT_FEEDBACK_ENDPOINTS.login,
      { student_id: String(studentId).trim(), password },
      { skipAuthRedirect: true } // a 401 here means wrong password, not an expired session
    );
    const s = data?.student_data;
    if (!s?.token) throw new Error("Login response has no token");
    return {
      token: s.token,
      user: {
        id: s.id,
        studentId: s.student_id,
        studentName: s.student_name,
        fatherName: s.father_name,
        email: s.email,
        phone: s.phone_no,
        campusId: s.campus_id,
        course: s.course_name,
        batch: s.batch_name,
        slot: s.slot_name,
        days: s.day_name,
        sro: s.sro_name,
        srm: s.srm_name,
        faculty: s.faculty_name,
      },
    };
  },

  /** POST /feedback/add (Bearer token is added by the Axios interceptor). */
  add: async (payload) => {
    const { data } = await Axios.post(STUDENT_FEEDBACK_ENDPOINTS.add, payload);
    return data;
  },
};
