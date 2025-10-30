import ProfileMenu from "./ProfileMenu";

export default function Topbar() {
  return (
    <div className="topbar">
      <h3>Altibbe Health Transparency</h3>
      <div>
          <span className="admin"></span>
          <ProfileMenu/>
        <img
          src="https://static.vecteezy.com/system/resources/previews/011/947/164/original/silver-user-icon-free-png.png"
          alt="user" 
          style={{ borderRadius: "50%", marginRight: "5px",height:"40px",width:"40px" ,padding:"4px"}}
        />
      </div>
    </div>
  );
}
