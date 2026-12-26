import axios from "axios";
import config from "../../config";

const FormServices = {};


// The API requires all seven fields; anything a form does not ask for is sent as "Not provided".
// The numbers are the API's maximum lengths.
const CONTACT_FIELDS = { name: 256, email: 254, company: 256, phoneNo: 32, subject: 256, message: 5000, interestOfServices: 256 };

const friendlyError = (err) => {
    const status = err.response?.status;
    if (status === 429) return "Too many requests. Please wait a little and try again.";
    if (status === 422) return "Some details were not accepted. Please check them and try again.";
    return "We couldn't send your message. Please try again in a moment.";
};

// Every website enquiry form sends through here. On failure it throws an Error whose message can be shown to the visitor.
FormServices.submitContact = async (fields) => {
    const body = {};
    Object.entries(CONTACT_FIELDS).forEach(([key, max]) => {
        body[key] = (fields[key] || "").trim().slice(0, max) || "Not provided";
    });
    try {
        return await axios.post(`${config.formsApiUrl}/v1/contact`, body, { timeout: 20000 });
    } catch (err) {
        throw new Error(friendlyError(err), { cause: err });
    }
};

// Fire and forget: a failed visit record must never affect the page.
FormServices.recordVisit = (path) => {
    fetch(`${config.formsApiUrl}/v1/website-visits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path }),
        keepalive: true,
    }).catch(() => {});
};


FormServices.designConsultant = (formdata) => {
    return axios.post(`${config.apiUrl}/api/design-consultant`, formdata);
};


export default FormServices;
