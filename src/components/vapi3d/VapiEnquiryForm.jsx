import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowDown, FaCalendarAlt, FaCheck, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaRulerCombined, FaUser } from "react-icons/fa";
import FormServices from "../../services/FormServices";

const EMPTY = { loc: "", area: "", date: "", name: "", phone: "", mail: "" };

const validate = (f) => {
  const e = {};
  if (!f.loc.trim()) e.loc = "Project location is required";
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[+]?[\d\-()]{10,}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Please enter a valid phone number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.mail.trim())) e.mail = "Please enter a valid email";
  return e;
};

// The API has no fields for location, area or date, so they are sent as lines of the message.
const toMessage = (f) => [
  ["Project location", f.loc],
  ["Approximate area", f.area],
  ["Target date", f.date],
].map(([k, v]) => `${k}: ${v.trim() || "Not provided"}`).join("\n");

export default function VapiEnquiryForm() {
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");
  const [sent, setSent] = useState(false);

  const change = (k) => (e) => {
    const { value } = e.target;
    setData((p) => ({ ...p, [k]: value }));
    setErrors((p) => (p[k] ? { ...p, [k]: "" } : p));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const errs = validate(data);
    setErrors(errs);
    setFailed("");
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`vp-${first}`)?.focus(); return; }
    setBusy(true);
    try {
      await FormServices.submitContact({
        name: data.name,
        email: data.mail,
        phoneNo: data.phone,
        subject: "PEB project enquiry (Plan in Vapi page)",
        message: toMessage(data),
        interestOfServices: "PEB project in Vapi",
      });
      setData(EMPTY);
      setSent(true);
    } catch (err) {
      setFailed(err.message);
    } finally {
      setBusy(false);
    }
  };

  const input = (k, placeholder, max, extra) => (
    <>
      <input
        id={`vp-${k}`} type="text" placeholder={placeholder} maxLength={max} value={data[k]} onChange={change(k)}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `vp-${k}-e` : undefined} {...extra}
      />
      {errors[k] && <small className="vp-err" id={`vp-${k}-e`} role="alert">{errors[k]}</small>}
    </>
  );

  if (sent) {
    return (
      <div className="vp-form vp-sent" role="status">
        <span className="vp-sent-ic"><FaCheck aria-hidden="true" /></span>
        <h3>Enquiry sent</h3>
        <p>Thank you. Our team will get back to you soon.</p>
        <button type="button" className="vp-again" onClick={() => setSent(false)}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="vp-form" onSubmit={submit} noValidate aria-describedby="vp-form-note">
      <fieldset disabled={busy}>
        <legend className="vp-sr">Project enquiry</legend>
        <div className="vp-field">
          <label htmlFor="vp-loc"><FaMapMarkerAlt aria-hidden="true" /> Project location *</label>
          {input("loc", "Plot / area, Vapi GIDC", 300)}
        </div>
        <div className="vp-field">
          <label htmlFor="vp-area"><FaRulerCombined aria-hidden="true" /> Approximate area</label>
          {input("area", "Approx. area in sq. m", 100)}
        </div>
        <div className="vp-field">
          <label htmlFor="vp-date"><FaCalendarAlt aria-hidden="true" /> Target date</label>
          {input("date", "Month / year", 100)}
        </div>
        <div className="vp-field vp-field-wide">
          <span className="vp-field-h"><FaUser aria-hidden="true" /> Contact details *</span>
          <div className="vp-trio">
            <div><label className="vp-sr" htmlFor="vp-name">Name</label>{input("name", "Name", 256, { autoComplete: "name" })}</div>
            <div><label className="vp-sr" htmlFor="vp-phone">Phone</label>{input("phone", "Phone", 32, { type: "tel", autoComplete: "tel" })}</div>
            <div><label className="vp-sr" htmlFor="vp-mail">Email</label>{input("mail", "Email", 254, { type: "email", autoComplete: "email" })}</div>
          </div>
        </div>
      </fieldset>
      {failed && <p className="vp-failed" role="alert">{failed}</p>}
      <button type="submit" className="vp-submit" disabled={busy}><span>{busy ? "Sending…" : "Submit enquiry"}</span><i><FaArrowDown aria-hidden="true" /></i></button>
      <p className="vp-note" id="vp-form-note">
        <FaPhoneAlt aria-hidden="true" /><FaEnvelope aria-hidden="true" />
        <span>Fields marked * are required. You can also reach the team through <Link to="/contact-us">Contact Us</Link>.</span>
      </p>
    </form>
  );
}
