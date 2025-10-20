import React, { useState } from "react";
import Sidebar from "../../components/kasir/Sidebar";
import HeaderProfile from "../../components/kasir/HeaderProfile";
import ContentProfile from "../../components/kasir/ContentProfile";

const Profile = () => {
    // State untuk foto profil
    const [photoPreview, setPhotoPreview] = useState(null);

    // State untuk visibility password, sekarang ada 3 state terpisah
    const [showPasswordLama, setShowPasswordLama] = useState(false);
    const [showPasswordBaru, setShowPasswordBaru] = useState(false);
    const [showPasswordKonfirmasi, setShowPasswordKonfirmasi] = useState(false);

    // Definisikan state dan fungsi toggle untuk Sidebar di sini
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(true); // Default expanded
    const toggleSidebar = () => setIsSidebarExpanded(!isSidebarExpanded);

    // Handle file change for Photo (Handler tetap di komponen induk)
    const handlePhotoChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setPhotoPreview(URL.createObjectURL(file));
        } else {
            setPhotoPreview(null);
        }
    };

    // Fungsi renderContent diubah menjadi hanya me-return komponen ContentProfile
    const renderContent = () => (
        <ContentProfile
            photoPreview={photoPreview}
            handlePhotoChange={handlePhotoChange}
            showPasswordLama={showPasswordLama}
            setShowPasswordLama={setShowPasswordLama}
            showPasswordBaru={showPasswordBaru}
            setShowPasswordBaru={setShowPasswordBaru}
            showPasswordKonfirmasi={showPasswordKonfirmasi}
            setShowPasswordKonfirmasi={setShowPasswordKonfirmasi}
        />
    );

    // Masukkan keseluruhan layout ke dalam return komponen Profile
    return (
        <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
            <Sidebar
                currentPage="profile"
                isExpanded={isSidebarExpanded}
                toggleExpand={toggleSidebar}
            />
            <div className="flex-1 flex flex-col overflow-hidden h-screen">
                <HeaderProfile title="Profile" />
                <main className="flex-1 overflow-y-auto hide-scrollbar">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default Profile;
