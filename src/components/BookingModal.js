import { useEffect, useMemo, useState } from "react";
import { createBooking } from "../containers/Booking/action";

// Booking modal to add/edit/delete members and create booking
export default function BookingModal({ open, onClose, pkg, onCreated }) {
  const [members, setMembers] = useState([{ name: "", age: "", email: "", bloodGroup: "", address: "" }]);
  const [submitting, setSubmitting] = useState(false);
  const [startDate, setStartDate] = useState(""); // YYYY-MM-DD
  const [durationDays, setDurationDays] = useState(4);
  const [travelMode, setTravelMode] = useState("bus");
  const price = pkg?.price ?? 0;

  useEffect(() => {
    if (open) {
      // reset when opened
      setMembers([{ name: "", age: "", email: "", bloodGroup: "", address: "" }]);
      setSubmitting(false);
      setStartDate("");
      setDurationDays(Number(pkg?.durationDays) || 4);
      setTravelMode("bus");
    }
  }, [open, pkg?.durationDays]);

  const total = useMemo(() => price * (members?.length || 0), [price, members]);

  // today's date in local timezone (YYYY-MM-DD)
  const todayStr = useMemo(() => {
    const now = new Date();
    // normalize to local date string safely
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const computedEndDate = useMemo(() => {
    if (!startDate || !durationDays) return "";
    const start = new Date(startDate);
    if (isNaN(start.getTime())) return "";
    const end = new Date(start);
    end.setDate(end.getDate() + Math.max(1, Number(durationDays)) - 1); // inclusive
    return end.toISOString().slice(0, 10);
  }, [startDate, durationDays]);

  const updateMember = (index, field, value) => {
    setMembers((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const addMember = () => {
    setMembers((prev) => [...prev, { name: "", age: "", email: "", bloodGroup: "", address: "" }]);
  };

  const removeMember = (index) => {
    setMembers((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    if (!startDate) return "Please select start date";
    // prevent past date submission
    if (startDate < todayStr) return "Start date cannot be in the past";
    if (!durationDays || Number(durationDays) < 1) return "Duration must be at least 1 day";
    if (!travelMode) return "Please select travel mode";
    if (!members || members.length === 0) return "Add at least 1 member";
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      if (!m.name?.trim()) return `Member ${i + 1}: name required`;
      const ageNum = parseInt(m.age, 10);
      if (Number.isNaN(ageNum) || ageNum < 0) return `Member ${i + 1}: valid age required`;
      if (!m.email?.trim()) return `Member ${i + 1}: email required`;
      if (!m.bloodGroup?.trim()) return `Member ${i + 1}: blood group required`;
      if (!m.address?.trim()) return `Member ${i + 1}: address required`;
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (!pkg?.id) return;
    const err = validate();
    if (err) {
      alert(err);
      return;
    }
    setSubmitting(true);
    try {
      // cast age to number
      const normalized = members.map((m) => ({
        name: m.name.trim(),
        age: parseInt(m.age, 10),
        email: m.email.trim(),
        bloodGroup: m.bloodGroup.trim(),
        address: m.address.trim(),
      }));
      const endDate = computedEndDate;
      await createBooking(pkg.id, normalized, {
        startDate,
        endDate,
        durationDays: Number(durationDays),
        travelMode,
      });
      onCreated?.();
      onClose?.();
      alert("Booking created (pending)");
    } catch (e) {
      alert("Failed. Please login and try again");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Overlay with blur and dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b flex items-center justify-between bg-gray-50">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Create Booking</h3>
              <p className="text-sm text-gray-600">{pkg?.title} — ₹{price} per person</p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>

          {/* Body - scrollable */}
          <form onSubmit={handleSubmit} className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
            {/* Trip details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Start Date</label>
                <input type="date" min={todayStr} value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Duration (days)</label>
                <input type="number" min={1} value={durationDays} readOnly className="w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Travel Mode</label>
                <select value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                  <option value="bus">Bus</option>
                  <option value="train">Train</option>
                  <option value="flight">Flight</option>
                  <option value="car">Car</option>
                  <option value="other">Other</option>
                </select>
              </div>
              {computedEndDate && (
                <div className="md:col-span-3 text-sm text-gray-700">
                  End Date: <span className="font-medium">{computedEndDate}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold">Members ({members.length})</h4>
              <button type="button" onClick={addMember} className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">+ Add Member</button>
            </div>

            <div className="space-y-5">
              {members.map((m, idx) => (
                <div key={idx} className="border rounded-xl p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-semibold">Member {idx + 1}</h5>
                    <button type="button" className="text-red-600 hover:underline" onClick={() => removeMember(idx)}>
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Name</label>
                      <input value={m.name} onChange={(e) => updateMember(idx, 'name', e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Full name" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Age</label>
                      <input type="number" value={m.age} onChange={(e) => updateMember(idx, 'age', e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="0" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Email</label>
                      <input type="email" value={m.email} onChange={(e) => updateMember(idx, 'email', e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="name@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Blood Group</label>
                      <input value={m.bloodGroup} onChange={(e) => updateMember(idx, 'bloodGroup', e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="O+ / A+ / ..." />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-gray-600 mb-1">Address</label>
                      <input value={m.address} onChange={(e) => updateMember(idx, 'address', e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Street, City" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          
            {/* Footer */}
            <div className="flex items-center justify-between pt-2">
              <div className="text-lg font-semibold">Total: <span className="text-green-600">₹{total}</span></div>
              <div className="space-x-3">
                <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border">Cancel</button>
                <button type="submit" disabled={submitting} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60">
                  {submitting ? 'Creating...' : 'Create Booking'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}