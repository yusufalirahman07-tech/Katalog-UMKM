// src/pages/Dashboard.tsx
import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
    return (
        <>
            <h2>Halaman Dashboard</h2>
            <nav>
                <ul>
                    <li>
                        <Link to={"profile"}>Profil Saya</Link>
                    </li>
                    <li>
                        <Link to={"settings"}>Pengaturan</Link>
                    </li>
                </ul>
            </nav>
            <hr />
            <Outlet />
        </>
    );
}