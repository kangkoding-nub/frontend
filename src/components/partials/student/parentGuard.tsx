import {GUARD_OPTIONS, PARENT_JOB_OPTIONS, PARENT_STUDY_OPTIONS} from "@/common/constants/student";
import {RSelect} from "@/components";
import type {OptionsType} from "@/types";
import React, {useEffect, useMemo} from "react";
import {Controller, useWatch} from "react-hook-form";

const ParentGuard = ({methods}: {methods: any}) => {
    const {register, formState: {errors}, control, setValue, watch} = methods;
    const guardStatus: OptionsType = useWatch({control, name: 'guardStatus'})
    const guardRules = useMemo<string | false>(() => {
        return guardStatus?.value === '3' ? 'Kolom tidak boleh kosong.' : false
    }, [guardStatus])

    useEffect(() => {
        if (guardStatus?.value === '1') {
            setValue('guardName', watch('fatherName'));
            setValue('guardNik', watch('fatherNik'));
            setValue('guardPhone', watch('fatherPhone'));
            setValue('guardStudy', watch('fatherStudy'));
            setValue('guardJob', watch('fatherJob'));
        } else if (guardStatus?.value === '2') {
            setValue('guardName', watch('motherName'));
            setValue('guardNik', watch('motherNik'));
            setValue('guardPhone', watch('motherPhone'));
            setValue('guardStudy', watch('motherStudy'));
            setValue('guardJob', watch('motherJob'));
        } else {
            setValue('guardName', watch(''));
            setValue('guardNik', watch(''));
            setValue('guardPhone', watch(''));
            setValue('guardStudy', watch(''));
            setValue('guardJob', watch(''));
        }
    }, [guardStatus]);
    return (
        <React.Fragment>
            <hr/>
            <div className="form-group">
                <label className="form-label" htmlFor="guardStatus">Status Wali</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="guardStatus"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Status Wali"
                                    options={GUARD_OPTIONS}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                            </React.Fragment>
                        )}/>
                    <input type="hidden" id="guardStatus" className="form-control" />
                    {errors.guardStatus && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="guardName">Nama Wali</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="guardName"
                        placeholder="Ex. Salsa Meysandi"
                        disabled={!guardRules}
                        {...register("guardName", {required: guardRules})}
                    />
                    {errors.guardName && <span className="invalid">{errors.name.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="guardNik">NIK Wali</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="guardNik"
                        placeholder="Ex. 1234512345123456"
                        disabled={!guardRules}
                        {...register("guardNik", {
                            required: guardRules,
                            pattern: {
                                value: /^\d{16}$/,
                                message: 'NIK tidak valid',
                            }
                        })}
                    />
                    {errors.guardNik && <span className="invalid">{errors.guardNik.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-4">
                <label className="form-label" htmlFor="guardPhone">Nomor HP Wali</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="guardPhone"
                        placeholder="Ex. 082229355600"
                        disabled={!guardRules}
                        {...register("guardPhone", {required: guardRules})}
                    />
                    {errors.guardPhone && <span className="invalid">{errors.guardPhone.message}</span>}
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="guardStudy">Pendidikan Wali</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="guardStudy"
                        rules={{required: guardRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pendidikan Wali"
                                    options={PARENT_STUDY_OPTIONS}
                                    value={field.value}
                                    isDisabled={!guardRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="guardStudy" className="form-control"/>
                                {errors.guardStudy && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="guardJob">Pekerjaan Wali</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="guardJob"
                        rules={{required: guardRules}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Pekerjaan Wali"
                                    options={PARENT_JOB_OPTIONS}
                                    value={field.value}
                                    isDisabled={!guardRules}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="guardJob" className="form-control"/>
                                {errors.guardJob && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default ParentGuard;