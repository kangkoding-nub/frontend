import React, { useEffect, type ReactNode } from "react";
import { Routes, Route, useLocation, BrowserRouter } from "react-router-dom";
import ThemeProvider from "@/layout/provider/theme";
import {NoSidebar, WithSidebar} from '@/layout';
import Dashboard from '@/pages/dashboard';
import ProtectedRoute from "@/router/protectedRoute";
import Login from "@/pages/auth/login";
import Register from "@/pages/register";
import {ToastContainer} from "react-toastify";
import Year from "@/pages/master/year";
import InstitutionDetails from "@/pages/institution/detail";
import Announcement from "@/pages/announcement";
import Download from "@/pages/download";
import Logout from "@/pages/auth/logout";
import Error404 from "@/pages/error/error404";
import Student from "@/pages/student";
import StudentAdd from "@/pages/student/partials/add"
import StudentPrint from "@/pages/student/partials/print"

interface ScrollToTopProps {
    children: ReactNode;
}

const ScrollToTop: React.FC<ScrollToTopProps> = ({ children }) => {
    const location = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return <>{children}</>;
};

const Router: React.FC = () => {
    return (
        <BrowserRouter>
            <ScrollToTop>
                <Routes>
                    <Route element={<ThemeProvider/>}>
                        <Route element={<WithSidebar />}>
                            <Route element={<ProtectedRoute />}>
                                <Route path='/dashboard' element={<Dashboard />} />
                                <Route path='/master-data/tahun-pelajaran' element={<Year />} />
                                <Route path='/profil-lembaga/:id/detail' element={<InstitutionDetails/>}/>
                                <Route path='/data-pendaftar' element={<Student />} />
                                <Route path='/data-pendaftar/tambah' element={<StudentAdd />} />
                                <Route path='/data-pendaftar/:id/cetak' element={<StudentPrint />} />
                            </Route>
                            <Route path="/" element={<Dashboard/>} />
                            <Route path="/pendaftaran" element={<Register/>} />
                            <Route path="/pengumuman" element={<Announcement/>} />
                            <Route path="/unduhan" element={<Download/>} />
                        </Route>
                        <Route element={<NoSidebar/>}>
                            <Route path="/auth/keluar" element={<Logout/>}/>
                            <Route path="/auth/masuk" element={<Login />} />
                            <Route path='/pendaftaran/:id/cetak' element={<StudentPrint />} />
                            <Route path="*" element={<Error404/>}/>
                        </Route>
                    </Route>
                </Routes>
            </ScrollToTop>
            <ToastContainer />
        </BrowserRouter>
    );
};

export default Router;
