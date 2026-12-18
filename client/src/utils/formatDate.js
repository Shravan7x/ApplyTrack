export const formatDate = (dateValue) => {
    if (!dateValue) {
        return "—";
    }

    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) {
        return "—";
    }

    return parsed.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
};

export const toInputDate = (dateValue) => {
    if (!dateValue) {
        return "";
    }

    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) {
        return "";
    }

    return parsed.toISOString().split("T")[0];
};
