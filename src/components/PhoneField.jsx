import { useEffect, useRef } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";

// Phone input with a country-code dropdown that reads/writes a single combined
// string like "+91 9900114544" (used by the admin edit form).
export default function PhoneField({ value, onChange, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const iti = intlTelInput(ref.current, {
      initialCountry: "in",
      separateDialCode: true,
      preferredCountries: ["in", "us", "gb", "ae", "sg"],
    });
    if (value) { try { iti.setNumber(String(value).replace(/\s+/g, "")); } catch { /* ignore */ } }

    const sync = () => {
      const d = iti.getSelectedCountryData();
      const nat = ref.current.value.trim();
      onChange(nat ? `+${d.dialCode} ${nat}` : "");
    };
    ref.current.addEventListener("input", sync);
    ref.current.addEventListener("countrychange", sync);
    return () => { try { iti.destroy(); } catch { /* ignore */ } };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <input ref={ref} type="tel" className={`${className} !pl-[92px]`} placeholder="XXXXX XXXXX" />;
}
