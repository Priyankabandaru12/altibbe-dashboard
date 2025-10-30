import React, { useState } from "react";
import "./ProfileMenu.css";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="profile-menu">
      <div className="profile-name" onClick={() => setOpen(!open)}>
        Admin dashboard
      </div>

      {open && (
        <div className="dropdown">
          <p>Profile</p>
          <p>Settings</p>
          <p>Logout</p>
        </div>
      )}
    </div>
  );
}