import { useEffect, useRef, useState } from "react";

export default function AddEditModal({
  isOpen,
  onClose,
  onSubmit,
  title = "Form",
  fields = [],
  initialData = null,
}) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const lastKey = useRef("");

  useEffect(() => {
    if (!isOpen) return;

    // create stable signature for fields + initialData
    const key = JSON.stringify({ fields, initialData });

    if (lastKey.current === key) return; // ⛔ prevent re-run
    lastKey.current = key;

    if (initialData) {
      setFormData(initialData);
    } else {
      const emptyData = {};
      fields.forEach((field) => {
        emptyData[field.name] = "";
      });
      setFormData(emptyData);
    }

    setErrors({});
  }, [isOpen, initialData, fields]);

  const handleChange = (e, name) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    fields.forEach((field) => {
      const value = formData[field.name];

      if (field.required && (!value || value.toString().trim() === "")) {
        newErrors[field.name] = "This field is mandatory";
      }

      if (field.type === "email" && value) {
        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(value)) {
          newErrors[field.name] = "Invalid email format";
        }
      }

      if (field.type === "number" && value) {
        if (isNaN(value)) {
          newErrors[field.name] = "Must be a valid number";
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3">
      <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl p-5">

        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-lg font-semibold text-amber-800">
            {title}
          </h2>

          <button onClick={onClose} className="text-gray-500 hover:text-red-500 text-xl">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {fields.map((field, index) => (
            <div key={index}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
                {field.required && <span className="text-red-500"> *</span>}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-amber-300"
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(e, field.name)}
                />
              ) : field.type === "select" ? (
                <select
                  className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-amber-300"
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(e, field.name)}
                >
                  <option value="">Select</option>
                  {field.options?.map((opt, i) => (
                    <option key={i} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-amber-300"
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(e, field.name)}
                />
              )}

              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100">
              Cancel
            </button>

            <button type="submit" className="px-4 py-2 text-sm bg-amber-600 text-white rounded-md hover:bg-amber-700">
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}