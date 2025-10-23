import React from "react";

const ProfileSettings = () => {
  return (
    <div
      className="profile-settings-page"
      style={{
        padding: "60px 24px",
        background: "linear-gradient(135deg, #f9fafb, #eef2ff)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#111827",
            marginBottom: 8,
          }}
        >
          👤 Profile & Settings
        </h1>
        <p style={{ color: "#6b7280", fontSize: 16 }}>
          Manage your personal information, preferences, and notifications.
        </p>
      </div>

      {/* Profile Information Card */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          padding: "32px 28px",
          marginBottom: 40,
          width: "100%",
          maxWidth: 700,
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
        }}
      >
        <h2
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: "#1f2937",
            marginBottom: 20,
          }}
        >
          🪪 Profile Information
        </h2>

        <div style={{ display: "grid", gap: 20 }}>
          {[
            { label: "Full Name", type: "text", value: "John Doe" },
            { label: "Email", type: "email", value: "john.doe@example.com" },
            { label: "Phone", type: "tel", value: "+91 98765 43210" },
          ].map((field, index) => (
            <div key={index}>
              <label
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                defaultValue={field.value}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #d1d5db",
                  borderRadius: 10,
                  outline: "none",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#6366f1";
                  e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#d1d5db";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          ))}

          <div>
            <label
              style={{
                display: "block",
                marginBottom: 6,
                fontWeight: 500,
                color: "#374151",
              }}
            >
              Location
            </label>
            <select
              style={{
                width: "100%",
                padding: "10px 14px",
                border: "1px solid #d1d5db",
                borderRadius: 10,
                outline: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#6366f1";
                e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#d1d5db";
                e.target.style.boxShadow = "none";
              }}
            >
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Lucknow</option>
            </select>
          </div>

          <button
            style={{
              background: "linear-gradient(90deg, #4f46e5, #6366f1)",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "12px 28px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "transform 0.2s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            💾 Save Changes
          </button>
        </div>
      </div>

      {/* Settings Section */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          padding: "32px 28px",
          width: "100%",
          maxWidth: 700,
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
        }}
      >
        <h2
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: "#1f2937",
            marginBottom: 20,
          }}
        >
          ⚙️ Settings
        </h2>

        <div style={{ display: "grid", gap: 18 }}>
          {[
            { label: "Email Notifications", checked: true },
            { label: "SMS Notifications", checked: false },
            { label: "Marketing Emails", checked: true },
          ].map((setting, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom:
                  i !== 2 ? "1px solid #e5e7eb" : "1px solid transparent",
              }}
            >
              <span style={{ color: "#374151", fontWeight: 500 }}>
                {setting.label}
              </span>
              <input type="checkbox" defaultChecked={setting.checked} />
            </div>
          ))}

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "12px 28px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "transform 0.2s ease, background 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#dc2626";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#ef4444";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              🗑️ Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;

