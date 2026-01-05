import React, {useEffect, useState} from "react";
import Head from "@/layout/head";
import {Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, PreviewCard, ReactDataTable} from "@/components";
import Content from "@/layout/content";
import {useYearContext} from "@/common/hooks/useYearContext";
import type {ColumnType, StudentType} from "@/types";
import {student} from "@/common/api/public";
import {getGender} from "@/helpers";

const Announcement = () => {
    const year = useYearContext()
    const [loadData, setLoadData] = useState(true)
    const [students, setStudents] = useState<Partial<StudentType>[]>([])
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
    ];

    useEffect(() => {
        student({type: 'datatable', role: 'public'}).then((resp) => {
            if (resp) setStudents(resp)
        }).finally(() => setLoadData(false));
    }, [])

    return (
        <React.Fragment>
            <Head title={"Pengumuman"}/>
            <Content>
                <Block size="lg">
                    <BlockHead>
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle tag="h5">Data Pendaftar</BlockTitle>
                                <p>Tahun Ajaran {year?.name}</p>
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

export default Announcement;