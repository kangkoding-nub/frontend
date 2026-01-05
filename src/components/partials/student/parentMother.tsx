import {PARENT_JOB_OPTIONS, PARENT_OPTIONS, PARENT_STUDY_OPTIONS} from "@/common/constants/student";
import {RSelect} from "@/components";
import type {OptionsType} from "@/types";
import React, {useMemo} from "react";
import {Controller, useWatch} from "react-hook-form";

const ParentMother = ({methods}: {methods: any}) => {
    const {register, formState: {errors}, control} = methods;
    const motherStatus: OptionsType = useWatch({control, name: 'motherStatus'})
    const motherRules = useMemo<string | false>(() => {
        return motherStatus?.value === '1' ? 'Kolom tidak boleh kosong.' : false
    }, [motherStatus])
    return (
        <React.Fragment>
            <div className="form-group">
                <label className="form-label" htmlFor="motherStatus">Status Ibu Kandung</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="motherStatus"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Status Ibu"
                                    options={PARENT_OPTIONS}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="motherStatus" className="form-control"/>
                                {errors.motherStatus && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="motherName">Nama Ibu Kandung</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="motherName"
                        placeholder="Ex. Salsa Meysandi"
                        {...register("motherName", {required: 'Kolom tidak boleh kosong.'})}
                    />
                    {errors.motherName && <span className="invalid">{errors.motherName.message}</span>}
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="motherNik">NIK Ibu</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="motherNik"
                        placeholder="Ex. 1234512345123456"
                        disabled={!motherRules}
                        {...register("motherNik", {
                            required: motherRules,
                            pattern: {
                                value: /^\d{16}$/,
                                message: 'NIK tidak valid',
                            }
                        })}/>
                    {errors.motherNik && <span className="invalid">{errors.motherNik.message}</span>}
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="motherPhone">Nomor HP Ibu</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="motherPhone"
                        placeholder="Ex. 082229355600"
                        disabled={!motherRules}
                        {...register("motherPhone", {required: motherRules})}
                    />
                    {errors.motherPhone && <span className="invalid">{errors.motherPhone.message}</span>}
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="motherStudy">Pendidikan Ibu</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="motherStudy"
                        rules={{required: motherRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pendidikan Ibu"
                                    options={PARENT_STUDY_OPTIONS}
                                    value={field.value}
                                    isDisabled={!motherRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="motherStudy" className="form-control"/>
                                {errors.motherStudy && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="motherJob">Pekerjaan Ibu</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="motherJob"
                        rules={{required: motherRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pekerjaan Ibu"
                                    options={PARENT_JOB_OPTIONS}
                                    value={field.value}
                                    isDisabled={!motherRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="motherJob" className="form-control"/>
                                {errors.motherJob && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default ParentMother;