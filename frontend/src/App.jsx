import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000/api";

export default function App() {
  const [listings, setListings] = useState([]);
  const [areaFilter, setAreaFilter] = useState("");
  const [matchResult, setMatchResult] = useState(null);
  const [form, setForm] = useState({
    title: "",
    area: "Merul Badda",
    rent_bdt: 6500,
    room_type: "SHARED",
    owner_contact: "",
  });
  const [matchForm, setMatchForm] = useState({
    student_name: "",
    student_id: "",
    preferred_area: "Merul Badda",
    max_budget_bdt: 7500,
  });

  const fetchListings = async (area = "") => {
    const query = area ? `?area=${encodeURIComponent(area)}` : "";
    const res = await fetch(`${API_BASE}/listings/${query}`);
    if (res.ok) {
      setListings(await res.json());
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleListingSubmit = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE}/listings/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({
      title: "",
      area: "Merul Badda",
      rent_bdt: 6500,
      room_type: "SHARED",
      owner_contact: "",
    });
    fetchListings(areaFilter);
  };

  const handleVerify = async (id) => {
    await fetch(`${API_BASE}/listings/${id}/verify_and_notify/`, {
      method: "POST",
    });
    fetchListings(areaFilter);
  };

  const handleMatchSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/matches/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(matchForm),
    });
    if (res.ok) {
      setMatchResult(await res.json());
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>BracuBuddy — Student Housing & Verification Portal</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "2rem" }}>
        <form
          onSubmit={handleListingSubmit}
          style={{ display: "grid", gap: "0.6rem", background: "#fff", padding: "1.25rem", borderRadius: 8, border: "1px solid #e5e7eb" }}
        >
          <h3 style={{ margin: 0 }}>Post Bachelor Housing</h3>
          <input
            placeholder="Title (e.g., 2-Seat Shared Room near BRACU)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Area (Merul Badda, Aftabnagar, Mohakhali)"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Monthly Rent (BDT)"
            value={form.rent_bdt}
            onChange={(e) => setForm({ ...form, rent_bdt: Number(e.target.value) })}
            required
          />
          <select value={form.room_type} onChange={(e) => setForm({ ...form, room_type: e.target.value })}>
            <option value="SHARED">Shared Seat</option>
            <option value="SINGLE">Single Room</option>
            <option value="SUBLET">Bachelor Sublet</option>
          </select>
          <input
            placeholder="Owner Phone (+880...)"
            value={form.owner_contact}
            onChange={(e) => setForm({ ...form, owner_contact: e.target.value })}
            required
          />
          <button type="submit">Submit Listing</button>
        </form>

        <form
          onSubmit={handleMatchSubmit}
          style={{ display: "grid", gap: "0.6rem", background: "#fff", padding: "1.25rem", borderRadius: 8, border: "1px solid #e5e7eb" }}
        >
          <h3 style={{ margin: 0 }}>Find Verified Match</h3>
          <input
            placeholder="Student Name"
            value={matchForm.student_name}
            onChange={(e) => setMatchForm({ ...matchForm, student_name: e.target.value })}
            required
          />
          <input
            placeholder="BRACU Student ID"
            value={matchForm.student_id}
            onChange={(e) => setMatchForm({ ...matchForm, student_id: e.target.value })}
            required
          />
          <input
            placeholder="Preferred Area"
            value={matchForm.preferred_area}
            onChange={(e) => setMatchForm({ ...matchForm, preferred_area: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Max Budget (BDT)"
            value={matchForm.max_budget_bdt}
            onChange={(e) => setMatchForm({ ...matchForm, max_budget_bdt: Number(e.target.value) })}
            required
          />
          <button type="submit">Auto-Match Housing</button>
          {matchResult && (
            <div style={{ fontSize: "0.9rem", padding: "0.5rem", background: "#eff6ff", borderRadius: 6 }}>
              {matchResult.matched_listing_detail
                ? `Matched: ${matchResult.matched_listing_detail.title} (৳${matchResult.matched_listing_detail.rent_bdt})`
                : "No verified listing within budget yet."}
            </div>
          )}
        </form>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <input
          style={{ width: "100%" }}
          placeholder="Filter listings by area (e.g., Badda, Aftabnagar)..."
          value={areaFilter}
          onChange={(e) => {
            setAreaFilter(e.target.value);
            fetchListings(e.target.value);
          }}
        />
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {listings.map((item) => (
          <div
            key={item.id}
            style={{ background: "#fff", border: "1px solid #e5e7eb", padding: "1rem", borderRadius: 8 }}
          >
            <strong>{item.title}</strong> — {item.area} ({item.room_type})
            <p style={{ margin: "0.4rem 0" }}>
              Rent: ৳{item.rent_bdt}/month | Contact: {item.owner_contact}
            </p>
            <p style={{ margin: "0.4rem 0" }}>
              Status:{" "}
              {item.is_verified ? "Verified (University Authority Notified)" : "Pending Verification"}
            </p>
            {!item.is_verified && (
              <button onClick={() => handleVerify(item.id)}>
                Verify & Notify University Authority
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
