import {GENDER_OPTIONS, RELIGION_OPTIONS} from "@/common/constants/student";
import {Row, RSelect} from "@/components";
import React from "react";
import DatePicker, {registerLocale} from "react-datepicker";
import {Controller} from "react-hook-form";
import {id} from "date-fns/locale/id";

registerLocale('id', id)

const Personal = ({methods}: {methods: any}) => {
    const {register, formState: {errors}, control} = methods;
    return (
        <Row className="gy-0">
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="name">Nama Lengkap</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        placeholder="Ex. Achmad Wikramawardhana"
                        {...register("name", {required: 'Kolom tidak boleh kosong.'})}
                    />
                    {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="surname">Nama Panggilan</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="surname"
                        placeholder="Ex. Wikrama"
                        {...register("surname", {required: true})}
                    />
                    {errors.surname && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="birthPlace">Tempat Lahir</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="birthPlace"
                        placeholder="Ex. Jepara"
                        {...register("birthPlace", {required: true})}
                    />
                    {errors.birthPlace && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="birthDate">Tanggal Lahir</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="birthDate"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <DatePicker
                                    selected={field.value}
                                    onChange={(date) => field.onChange(date)}
                                    locale="id"
                                    dateFormat="dd/MM/yyyy"
                                    className="form-control date-picker"
                                    placeholderText="Pilih Tanggal Lahir"
                                />
                            </React.Fragment>
                        )}/>
                    <input type="hidden" id="birthDate" className="form-control"/>
                    {errors.birthDate && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="nisn">NISN</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="nisn"
                        placeholder="Ex. 12345678"
                        {...register("nisn", {
                            required: false,
                            pattern: {
                                value: /^\d{10}$/,
                                message: 'NISN tidak valid',
                            }
                        })}
                    />
                    {errors.nisn && <span className="invalid">{errors.nisn.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="nik">NIK</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="nik"
                        placeholder="Ex. 1234512345123456"
                        {...register("nik", {
                            required: 'Kolom tidak boleh kosong',
                            pattern: {
                                value: /^\d{16}$/,
                                message: 'NIK tidak valid',
                            }
                        })}
                    />
                    {errors.nik && <span className="invalid">{errors.nik.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="gender">Jenis Kelamin</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="gender"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Jenis Kelamin"
                                    options={GENDER_OPTIONS}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="gender" className="form-control"/>
                                {errors.gender && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="orderBorn">Anak Ke</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="orderBorn"
                        placeholder="Ex. 1"
                        {...register("orderBorn", {required: true})}
                    />
                    {errors.orderBorn && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="religion">Agama</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="religion"
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Agama"
                                    options={RELIGION_OPTIONS}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="religion"/>
                                {errors.religion && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="fromSchool">Asal Sekolah</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="fromSchool"
                        placeholder="Ex. RA Mentari Pagi"
                        {...register("fromSchool", {required: true})}
                    />
                    {errors.fromSchool && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
        </Row>
    )
}

export default Personal