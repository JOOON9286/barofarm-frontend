import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../admin/AdminSidebar.jsx'; // .jsx 확장자 추가

// 관리자 페이지의 공통 레이아웃
const AdminLayout = () => {
    return (
        <div style={styles.layoutContainer}>
            <AdminSidebar />
            <main style={styles.mainContent}>
                <Outlet />
            </main>
        </div>
    );
};

// 인라인 스타일
const styles = {
    layoutContainer: {
        display: 'flex',
        minHeight: '100vh',
    },
    mainContent: {
        flexGrow: 1,
        backgroundColor: '#f8f9fa',
    }
};

export default AdminLayout;