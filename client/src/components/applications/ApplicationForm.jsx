import { useState } from "react";
import { toInputDate } from "../../utils/formatDate";
import Input from "../common/Input";
import Button from "../common/Button";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];
const STATUS_OPTIONS = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

const getInitialValues = (initialData) => {
    if (initialData) {
        return {
            company: initialData.company || "",
            position: initialData.position || "",
            location: initialData.location || "",
            jobType: initialData.jobType || "Full-time",
            salary: initialData.salary || "",
            jobUrl: initialData.jobUrl || "",
            appliedDate: toInputDate(initialData.appliedDate) || toInputDate(new Date()),
            status: initialData.status || "Applied",
            notes: initialData.notes || ""
        };
    }

    return {
        company: "",
        position: "",
        location: "",
        jobType: "Full-time",
        salary: "",
        jobUrl: "",
        appliedDate: toInputDate(new Date()),
        status: "Applied",
        notes: ""
    };
};

const ApplicationForm = ({
    initialData = null,
    onSubmit,
    onCancel,
    submitting = false,
    apiError = ""
}) => {
    const [formData, setFormData] = useState(() => getInitialValues(initialData));
    const [fieldErrors, setFieldErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const errors = {};
        if (!formData.company.trim()) {
            errors.company = "Company name is required";
        }
        if (!formData.position.trim()) {
            errors.position = "Position is required";
        }
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) {
            return;
        }

        const errors = validate();
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        await onSubmit({
            company: formData.company.trim(),
            position: formData.position.trim(),
            location: formData.location.trim(),
            jobType: formData.jobType,
            salary: formData.salary.trim(),
            jobUrl: formData.jobUrl.trim(),
            appliedDate: formData.appliedDate,
            status: formData.status,
            notes: formData.notes.trim()
        });
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {apiError && (
                <div className="alert alert-error" role="alert">
                    {apiError}
                </div>
            )}

            <div className="form-grid">
                <Input
                    id="app-company"
                    name="company"
                    label="Company Name"
                    placeholder="e.g. Google"
                    value={formData.company}
                    onChange={handleChange}
                    error={fieldErrors.company}
                    required
                />

                <Input
                    id="app-position"
                    name="position"
                    label="Position"
                    placeholder="e.g. Software Engineer Intern"
                    value={formData.position}
                    onChange={handleChange}
                    error={fieldErrors.position}
                    required
                />
            </div>

            <div className="form-grid">
                <Input
                    id="app-location"
                    name="location"
                    label="Location"
                    placeholder="e.g. Bengaluru / Remote"
                    value={formData.location}
                    onChange={handleChange}
                />

                <div className="form-group">
                    <label htmlFor="app-job-type" className="form-label">
                        Job Type
                    </label>
                    <select
                        id="app-job-type"
                        name="jobType"
                        className="filter-select"
                        value={formData.jobType}
                        onChange={handleChange}
                    >
                        {JOB_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-grid">
                <Input
                    id="app-salary"
                    name="salary"
                    label="Salary"
                    placeholder="e.g. 12 LPA / $45/hr"
                    value={formData.salary}
                    onChange={handleChange}
                />

                <Input
                    id="app-applied-date"
                    name="appliedDate"
                    type="date"
                    label="Application Date"
                    value={formData.appliedDate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="app-status" className="form-label">
                        Status
                    </label>
                    <select
                        id="app-status"
                        name="status"
                        className="filter-select"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                <Input
                    id="app-job-url"
                    name="jobUrl"
                    type="url"
                    label="Job URL"
                    placeholder="https://careers.company.com/..."
                    value={formData.jobUrl}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="app-notes" className="form-label">
                    Notes
                </label>
                <textarea
                    id="app-notes"
                    name="notes"
                    className="form-textarea"
                    placeholder="Referral details, interview prep notes, or follow-up dates..."
                    value={formData.notes}
                    onChange={handleChange}
                />
            </div>

            <div className="modal-actions">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={submitting}
                >
                    Cancel
                </Button>
                <Button type="submit" loading={submitting}>
                    {submitting
                        ? "Saving..."
                        : initialData
                            ? "Save Changes"
                            : "Add Application"}
                </Button>
            </div>
        </form>
    );
};

export default ApplicationForm;
