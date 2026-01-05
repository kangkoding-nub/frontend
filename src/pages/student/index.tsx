import React, {useEffect, useState} from "react";
import Head from "@/layout/head";
import Content from "@/layout/content";
import {
    Block,
    BlockBetween,
    BlockHead,
    BlockHeadContent,
    BlockTitle,
    Button, Icon,
    PreviewCard,
    ReactDataTable
} from "@/components";
import {useYearContext} from "@/common/hooks/useYearContext";
import type {ColumnType, StudentType} from "@/types";
import {getGender} from "@/helpers";
import {get as getStudent, destroy as destroyStudent} from "@/common/api/student"
import {ButtonGroup, Spinner} from "reactstrap";
import {useNavigate} from "react-router-dom";

const Student = () => {
    const year = useYearContext()
    const navigate = useNavigate()
    const [sm, updateSm] = useState(false)
    const [loading, setLoading] = useState<boolean|number|undefined>(false)
    const [loadData, setLoadData] = useState(true)
    const [students, setStudents] = useState<StudentType[]>([])
    const Column: ColumnType<Partial<StudentType>>[] = [
        {
            name: "Nama",
            selector: (row) => row.name,
            sortable: false,
        },
        {
            name: "NISN",
            selector: (row) => row?.nisn,
            sortable: false,
        },
        {
            name: "Jenis Kelamin",
            selector: (row) =>  getGender(row?.gender),
            sortable: false,
        },
        {
            name: "Nama Wali",
            selector: (row) => row?.guardName,
            sortable: false,
        },
        {
            name: "Alamat",
            selector: (row) => row?.street,
            sortable: false,
        },
        {
            name: "Aksi",
            selector: (row) => row?.street,
            sortable: false,
            cell: (row) => (
                <ButtonGroup size="sm">
                    <Button color="info" outline onClick={() => {
                        window.open(`/pendaftaran/${row.id}/cetak`, '_blank');
                    }}>
                        <Icon name="printer"/>
                    </Button>
                    <Button color="warning" outline onClick={() => {
                        navigate(`/data-pendaftar/${row.id}/ubah`)
                    }}>
                        <Icon name="edit"/>
                    </Button>
                    <Button color="danger" outline onClick={() => {
                        setLoading(row.id)
                        destroyStudent(row.id).then((resp) => {
                            if (resp) {
                                setLoadData(true)
                            }
                        }).finally(() => setLoading(false))
                    }}>
                        {loading === row.id ? <Spinner size="sm"/> : <Icon name="trash"/>}
                    </Button>
                </ButtonGroup>
            )
        },
    ];

    useEffect(() => {
        if (loadData) {
            getStudent({yearId: year?.id})
                .then((resp) => {
                    if (resp.length > 0) {
                        setStudents(resp);
                    }
                })
                .finally(() => setLoadData(false))
        }
    }, []);
    return (
        <React.Fragment>
            <Head title="Data Pendaftar"/>
            <Content>
                <Block size="lg">
                    <BlockHead>
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle tag="h5">Data Pendaftar</BlockTitle>
                                <p>
                                    Data pendaftar tahun pelajaran {year?.name}
                                </p>
                            </BlockHeadContent>
                            <BlockHeadContent>
                                <div className="toggle-wrap nk-block-tools-toggle">
                                    <Button
                                        className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                                        onClick={() => updateSm(!sm)}
                                    >
                                        <Icon name="menu-alt-r"/>
                                    </Button>
                                    <div className="toggle-expand-content" style={{display: sm ? "block" : "none"}}>
                                        <ul className="nk-block-tools g-3">
                                            <li>
                                                <Button color="primary" size="sm" outline className="btn-white"
                                                        onClick={() =>navigate('/data-pendaftar/tambah')}>
                                                    <Icon name="plus"/>
                                                    <span>TAMBAH</span>
                                                </Button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </BlockHeadContent>
                        </BlockBetween>
                    </BlockHead>
                    <PreviewCard>
                        <ReactDataTable data={students} columns={Column} pagination progressPending={loadData}/>
                    </PreviewCard>
                </Block>
            </Content>
        </React.Fragment>
    )
}

export default Student;