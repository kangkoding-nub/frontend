import {Col, Row} from "@/components";
import ParentGuard from "./parentGuard";
import ParentMother from "./parentMother";
import ParentFather from "./parentFather";

const Parent = ({methods}: { methods: any }) => {
    const {register, formState: {errors}} = methods
    return (
        <Row className="gy-3">
            <Col size={6}>
                <div className="form-group">
                    <label className="form-label" htmlFor="numberKk">Nomor KK</label>
                    <div className="form-control-wrap">
                        <input
                            type="text"
                            className="form-control"
                            id="numberKk"
                            placeholder="Ex. 1234512345123456"
                            {...register("numberKk", {required: 'Kolom tidak boleh kosong.'})}
                        />
                        {errors.numberKk && <span className="invalid">{errors.numberKk.message}</span>}
                    </div>
                </div>
            </Col>
            <Col size={6} className="mb-3">
                <div className="form-group">
                    <label className="form-label" htmlFor="fatherName">Nama Kepala Keluarga</label>
                    <div className="form-control-wrap">
                        <input
                            type="text"
                            className="form-control"
                            id="fatherName"
                            placeholder="Ex. Muhammad Arif Muntaha"
                            {...register("fatherName", {required: 'Kolom tidak boleh kosong.'})}
                        />
                        {errors.fatherName && <span className="invalid">{errors.fatherName.message}</span>}
                    </div>
                </div>
            </Col>
            <hr className="my-1" />
            <Col size={6}>
                <ParentFather methods={methods}/>
            </Col>
            <Col size={6} className='mb-2'>
                <ParentMother methods={methods}/>
            </Col>
            <Col size={12}>
                <Row className="gy-0">
                    <ParentGuard methods={methods}/>
                </Row>
            </Col>
        </Row>

    )
}

export default Parent