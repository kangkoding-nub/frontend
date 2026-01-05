import {PARENT_JOB_OPTIONS, PARENT_OPTIONS, PARENT_STUDY_OPTIONS} from "@/common/constants/student";
import {RSelect} from "@/components";
import type {OptionsType} from "@/types";
import React, {useMemo} from "react";
import {Controller, useWatch} from "react-hook-form";

const ParentFather = ({methods}: {methods: any}) => {
    const {register, formState: {errors}, control} = methods;
    const fatherStatus: OptionsType = useWatch({control, name: 'fatherStatus'})
    const fatherRules = useMemo<string | false>(() => {
        return fatherStatus?.value === '1' ? 'Kolom tidak boleh kosong.' : false
    }, [fatherStatus])
    return (
        <React.Fragment>
            <div className="form-group">
                <label className="form-label" htmlFor="fatherStatus">Status Ayah Kandung</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="fatherStatus"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Status Ayah"
                                    options={PARENT_OPTIONS}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="fatherStatus" className="form-control" />
                                {errors.fatherStatus && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="fatherName">Nama Ayah Kandung</label>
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
            <div className="form-group">
                <label className="form-label" htmlFor="fatherNik">NIK Ayah</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="fatherNik"
                        placeholder="Ex. 1234512345123456"
                        disabled={!fatherRules}
                        {...register("fatherNik", {
                            required: fatherRules,
                            pattern: {
                                value: /^\d{16}$/,
                                message: 'NIK tidak valid',
                            }
                        })}
                    />
                    {errors.fatherNik && <span className="invalid">{errors.fatherNik.message}</span>}
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="fatherPhone">Nomor HP Ayah</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="fatherPhone"
                        placeholder="Ex. 082229355600"
                        disabled={!fatherRules}
                        {...register("fatherPhone", {required: fatherRules})}
                    />
                    {errors.fatherPhone && <span className="invalid">{errors.fatherPhone.message}</span>}
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="fatherStudy">Pendidikan Ayah</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="fatherStudy"
                        rules={{required: fatherRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pendidikan Ayah"
                                    options={PARENT_STUDY_OPTIONS}
                                    value={field.value}
                                    isDisabled={!fatherRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="fatherStudy" className="form-control" />
                                {errors.fatherStudy && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="fatherJob">Pekerjaan Ayah</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="fatherJob"
                        rules={{required: fatherRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pekerjaan Ayah"
                                    options={PARENT_JOB_OPTIONS}
                                    value={field.value}
                                    isDisabled={!fatherRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="fatherJob" className="form-control" />
                                {errors.fatherJob && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default ParentFather;