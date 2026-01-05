import type {OptionsType} from "@/types";


export const GENDER_OPTIONS: OptionsType[] = [
    {value: 'L', label: 'Laki-laki'},
    {value: 'P', label: "Perempuan"}
]
export const RELIGION_OPTIONS: OptionsType[] = [
    {value: '1', label: 'Islam'},
    {value: '2', label: 'Protestan'},
    {value: '3', label: 'Katolik'},
    {value: '4', label: 'Hindu'},
    {value: '5', label: 'Buddha'},
    {value: '6', label: 'Lainnya'},
]

export const PARENT_OPTIONS: OptionsType[] = [
    {value: '1', label: 'Masih Hidup'},
    {value: '2', label: 'Sudah Meninggal'},
    {value: '3', label: 'Tidak Diketahui'},
]

export const GUARD_OPTIONS: OptionsType[] = [
    {value: '1', label: 'Sama Dengan Ayah Kandung'},
    {value: '2', label: 'Sama Dengan Ibu Kandung'},
    {value: '3', label: 'Lainnya'},
]

export const PARENT_STUDY_OPTIONS: OptionsType[] = [
    {value: '1', label: 'Tidak Bersekolah'},
    {value: '2', label: 'Tamat SD/Sederajad'},
    {value: '3', label: 'Tamat SMP/Sederajad'},
    {value: '4', label: 'Tamat SMA/Sederajad'},
    {value: '5', label: 'D1'},
    {value: '6', label: 'D2'},
    {value: '7', label: 'D3'},
    {value: '8', label: 'D4/S1'},
    {value: '9', label: 'S2'},
    {value: '10', label: 'S3'},
]

export const PARENT_JOB_OPTIONS: OptionsType[] = [
    {value: "1", label: "Tidak Bekerja"},
    {value: "2", label: "Pensiunan"},
    {value: "3", label: "PNS"},
    {value: "4", label: "TNI/Polisi"},
    {value: "5", label: "Guru/Dosen"},
    {value: "6", label: "Pegawai Swasta"},
    {value: "7", label: "Wiraswasta"},
    {value: "8", label: "Pengacara/Jaksa/Hakim/Notaris"},
    {value: "9", label: "Seniman/Pelukis/Artis/Sejenis"},
    {value: "10", label: "Dokter/Bidan/Perawat"},
    {value: "11", label: "Pilot/Pramugara"},
    {value: "12", label: "Pedagang"},
    {value: "13", label: "Petani/Peternak"},
    {value: "14", label: "Nelayan"},
    {value: "15", label: "Buruh (Tani/Pabrik/Bangunan)"},
    {value: "16", label: "Sopir/Masinis/Kondektur"},
    {value: "17", label: "Politikus"},
    {value: "18", label: "Lainnya"}
]