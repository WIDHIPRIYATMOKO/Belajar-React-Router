import { NavLink, Outlet } from 'react-router-dom';

export default function ProfilesPage() {
  const profiles = [1, 2, 3, 4, 5];

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <div
        style={{
          marginTop: '20px',
          fontSize: '30px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        {profiles.map((profile) => (
          <NavLink
            key={profile}
            to={`/profiles/${profile}`}
            // Ganti className menjadi style
            style={({ isActive }) => ({
              color: isActive ? '#1d4ed8' : '#333333', // #1d4ed8 adalah kode warna biru (ganti sesuai selera)
              textDecoration: 'none',
            })}
          >
            Profile {profile}
          </NavLink>
        ))}
      </div>
        <div style={{ borderLeft: '2px solid #eee', paddingLeft: '2rem', flex: 1 }}>
          <Outlet />
        </div>
    </div>
  );
}
