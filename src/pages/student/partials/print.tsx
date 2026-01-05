import React, {useEffect} from 'react';
import './print.css'; // Import the external CSS for styling
import Logo from "@/images/logo-small.png"

const Print: React.FC = () => {
    // useEffect(() => {
    //     setTimeout(() => window.print(), 500);
    // }, []);
    return (
        <div className="container">
            <table className="header" style={{width:'100%', border:'1px solid black'}}>
                <tbody>
                <tr>
                    <td rowSpan={4} style={{width:'10%'}}>
                        <img src={String(Logo)} alt="Logo" className="logo" />
                    </td>
                    <td>
                        <h4>YAYASAN DARUL HIKMAH MENGANTI</h4>
                    </td>
                </tr>
                <tr>
                    <td>
                        <h3>MADRASAH IBTIDAIYAH DARUL HIKMAH MENGANTI</h3>
                    </td>
                </tr>
                <tr>
                    <td>
                        NPSN: 12345678 NSM: 123456789012
                    </td>
                </tr>
                <tr>
                    <td>
                        Jalan Raya Jepara - Bugel KM 07 Menganti Kedung Jepara
                    </td>
                </tr>
                </tbody>
            </table>
            <header className="header">
                <h1>Yayasan Darul Hikmah Menganti MI Darul Hikmah</h1>
                <p className="address">
                    NPSN 1234567890 | NSM 1234567890 | Jalan Raya Jepara - Bugel KM 07 Menganti Kedung Jepara
                </p>
            </header>

            <div className="content">
                <section>
                    <h2>1. Informasi Pribadi</h2>
                    <p>Nama: ____________________________</p>
                    <p>Tempat, Tanggal Lahir: ____________________________</p>
                    <p>Alamat: ____________________________</p>
                    <p>Telepon: ____________________________</p>
                </section>

                <section>
                    <h2>2. Informasi Orangtua</h2>
                    <p>Nama Ayah: ____________________________</p>
                    <p>Nama Ibu: ____________________________</p>
                    <p>Alamat Orangtua: ____________________________</p>
                    <p>Telepon Orangtua: ____________________________</p>
                </section>
            </div>

            <footer className="footer">
                <div className="signature">
                    <p>Tanda Tangan Panitia:</p>
                    <div className="signature-line"></div>
                </div>
            </footer>
        </div>
    );
}

export default Print;
