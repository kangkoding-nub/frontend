import React, {useState} from "react";
import Head from "@/layout/head";
import {
    Block,
    BlockBetween,
    BlockHead,
    BlockHeadContent,
    BlockTitle,
    Button,
    Col,
    PreviewCard,
    Row
} from "@/components";
import {Spinner} from "reactstrap";
import Personal from "@/components/partials/student/personal";
import Parent from "@/components/partials/student/parent";
import Address from "@/components/partials/student/address";
import Content from "@/layout/content";
import {useYearContext} from "@/common/hooks/useYearContext";
import {useForm} from "react-hook-form";
import type {StudentFormType, StudentType} from "@/types";
import {store as storeStudent} from "@/common/api/student"
import moment from "moment/moment";

const Add = () => {
    const year = useYearContext()
    const methods = useForm<StudentFormType>()
    const {handleSubmit} = methods
    const [loading, setLoading] = useState(false)
    const onSubmit = (values: StudentFormType) => {
        setLoading(true)
       const formData: StudentType = {
           ...values,
           yearId: year?.id,
           birthDate: moment(values.birthDate).format('YYYY-MM-DD'),
           gender: values.gender.value,
           religion: values.religion.value,
           fatherStatus: values.fatherStatus?.value,
           fatherStudy: values.fatherStudy?.value,
           fatherJob: values.fatherJob?.value,
           motherStatus: values.motherStatus?.value,
           motherStudy: values.motherStudy?.value,
           motherJob: values.motherJob?.value,
           guardStatus: values.guardStatus?.value,
           guardStudy: values.guardStudy?.value,
           guardJob: values.guardJob?.value,
           province: values.province.value,
           city: values.province.value,
           district: values.district.value,
           village: values.district.value
       }
       storeStudent(formData).finally(() => setLoading(false))
    }

    return (
        <React.Fragment>
            <Head title="Tambah Pendaftar"/>
            <Content>
                <Block size="lg">
                    <BlockHead>
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle tag="h5">Tambah Pendaftar Baru</BlockTitle>
                                <p>Tahun Ajaran {year?.name}</p>
                            </BlockHeadContent>
                        </BlockBetween>
                    </BlockHead>
                    <Row className="gy-0">
                        <Col size={8}>
                            <PreviewCard>
                                <form className="is-alter" onSubmit={handleSubmit(onSubmit)}>
                                    <BlockTitle tag="h5" className="mt-3 mb-3">1. Informasi Pribadi</BlockTitle>
                                    <Personal methods={methods}/>
                                    <BlockTitle tag="h5" className="mt-3 mb-3">2. Informasi Orangtua</BlockTitle>
                                    <Parent methods={methods}/>
                                    <BlockTitle tag="h5" className="mt-3 mb-3">3. Informasi Alamat</BlockTitle>
                                    <Address methods={methods}/>
                                    <div className="form-group mt-5">
                                        <Button size="lg" className="btn-block" type="submit" color="primary">
                                            {loading ? <Spinner size="sm" color="light"/> : "SIMPAN"}
                                        </Button>
                                    </div>
                                </form>
                            </PreviewCard>
                        </Col>
                    </Row>
                </Block>
            </Content>
        </React.Fragment>
    )
}

export default Add