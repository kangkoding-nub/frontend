import {useYearContext} from "@/common/hooks/useYearContext";
import Address from "@/components/partials/student/address";
import Parent from "@/components/partials/student/parent";
import Personal from "@/components/partials/student/personal";
import React, {useState} from "react";
import Head from "@/layout/head";
import {
    Block,
    BlockBetween,
    BlockHead,
    BlockHeadContent,
    BlockTitle,
    Button,
    PreviewCard,
    Row, RToast
} from "@/components";
import Content from "@/layout/content";
import {Collapse, Spinner} from "reactstrap";
import {useForm} from "react-hook-form";
import type {StudentFormType, StudentType} from "@/types/model/student";
import moment from "moment/moment";
import {register} from "@/common/api/public";
import {useNavigate} from "react-router-dom";


const Register = () => {
    const year = useYearContext()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsOpen] = useState<number>(1)
    const toggleCollapse = (param: number) => {
        if (param === isOpen) {
            setIsOpen(0);
        } else {
            setIsOpen(param);
        }
    };
    const methods = useForm<StudentFormType>();
    const {handleSubmit} = methods;
    const onSubmit = async (value: StudentFormType) => {
        setLoading(true)
        const formData: StudentType = {
            yearId: year?.id,
            name: value.name,
            surname: value.surname,
            birthPlace: value.birthPlace,
            birthDate: moment(value.birthDate).format('YYYY-MM-DD'),
            nisn: value.nisn,
            nik: value.nik,
            gender: value.gender.value,
            orderBorn: value.orderBorn,
            religion: value.religion.value,
            fromSchool: value.fromSchool,
            numberKk: value.numberKk,
            fatherStatus: value.fatherStatus.value,
            fatherName: value.fatherName,
            fatherNik: value.fatherNik,
            fatherPhone: value.fatherPhone,
            fatherStudy: value.fatherStudy?.value,
            fatherJob: value.fatherStudy?.value,
            motherStatus: value.motherStatus?.value,
            motherName: value.motherName,
            motherNik: value.motherNik,
            motherPhone: value.motherPhone,
            motherStudy: value.motherStudy?.value,
            motherJob: value.motherJob?.value,
            guardStatus: value.guardStatus.value,
            guardName: value.guardName,
            guardNik: value.guardNik,
            guardPhone: value.guardPhone,
            guardStudy: value.guardStudy?.value,
            guardJob: value.guardJob?.value,
            province: JSON.stringify(value.province),
            city: JSON.stringify(value.city),
            district: JSON.stringify(value.district),
            village: JSON.stringify(value.village),
            street: value.street,
        }
        await register(formData).then((resp) => {
            if (resp) {
                RToast('Selamat Pendaftaran anda berhasil disimpan.', 'success')
                setTimeout(() => {
                    navigate("/")
                }, 2000)
            }
        }).finally(() => setLoading(false));
    }
    return (
        <React.Fragment>
            <Head title={"Halaman Pendaftaran"}/>
            <Content page="component">
                <Block size="lg">
                    <BlockHead>
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle tag="h5">Pendaftaran Murid Baru</BlockTitle>
                                <p>Tahun Ajaran {year?.name}</p>
                            </BlockHeadContent>
                        </BlockBetween>
                    </BlockHead>
                    <PreviewCard>
                        <form className="is-alter" onSubmit={handleSubmit(onSubmit)}>
                            <div className="accordion">
                                <div className="accordion-item">
                                    <div className={`accordion-head${isOpen !== 0 ? " collapsed" : ""}`}
                                         onClick={() => toggleCollapse(1)}>
                                        <h6 className="title">Informasi Pribadi</h6>
                                        <span className="accordion-icon"></span>
                                    </div>
                                    <Collapse className="accordion-body" isOpen={isOpen === 1}>
                                        <div className="accordion-inner">
                                            <Personal methods={methods}/>
                                        </div>
                                    </Collapse>
                                </div>
                                <div className="accordion-item">
                                    <div className={`accordion-head${isOpen !== 0 ? " collapsed" : ""}`}
                                         onClick={() => toggleCollapse(2)}>
                                        <h6 className="title">Informasi Orangtua</h6>
                                        <span className="accordion-icon"></span>
                                    </div>
                                    <Collapse className="accordion-body" isOpen={isOpen === 2}>
                                        <div className="accordion-inner">
                                            <Parent methods={methods}/>
                                        </div>
                                    </Collapse>
                                </div>
                                <div className="accordion-item">
                                    <div className={`accordion-head${isOpen !== 0 ? " collapsed" : ""}`}
                                         onClick={() => toggleCollapse(3)}>
                                        <h6 className="title">
                                            Informasi Tempat Tinggal
                                        </h6>
                                        <span className="accordion-icon"></span>
                                    </div>
                                    <Collapse className="accordion-body" isOpen={isOpen === 3}>
                                        <div className="accordion-inner">
                                            <Row className="gy-0">
                                                <Address methods={methods}/>
                                            </Row>
                                        </div>
                                    </Collapse>
                                    <Collapse className="accordion-body" isOpen={true}>
                                        <div className="accordion-inner">
                                            <Row className="gy-0">
                                                <div className="form-group">
                                                    <Button size="lg" className="btn-block" type="submit" color="primary">
                                                        {loading ? <Spinner size="sm" color="light" /> : "KIRIM PENDAFTARAN"}
                                                    </Button>
                                                </div>
                                            </Row>
                                        </div>
                                    </Collapse>
                                </div>
                            </div>
                        </form>
                    </PreviewCard>
                </Block>
            </Content>
        </React.Fragment>
    )
}

export default Register;