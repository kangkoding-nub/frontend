import {Row, RSelect} from "@/components";
import type {OptionsType} from "@/types";
import React, {useEffect, useState} from "react";
import {Controller, useWatch} from "react-hook-form";

const Address = ({methods} : {methods: any}) => {
    const {register, formState: {errors}, control} = methods;
    const [provinceOptions, setProvinceOptions] = useState<OptionsType[]>()
    const [cityOptions, setCityOptions] = useState<OptionsType[]>()
    const [districtOptions, setDistrictOptions] = useState<OptionsType[]>()
    const [villageOptions, setVillageOptions] = useState<OptionsType[]>()
    const province = useWatch({control, name: 'province'})
    const city = useWatch({control, name: 'city'})
    const district = useWatch({control, name: 'district'})

    useEffect(() => {
        fetch(`https://marifmuntaha.github.io/api-wilayah-indonesia/api/provinces.json`)
            .then(response => response.json())
            .then((provinces) => {
                setProvinceOptions(() => {
                    return provinces.map((province: any) => {
                        return {value: province.id, label: province.name}
                    })
                });
            });
    }, []);

    useEffect(() => {
        if(province) fetch(`https://marifmuntaha.github.io/api-wilayah-indonesia/api/regencies/${province.value}.json`)
            .then(response => response.json())
            .then((regencies) => {
                setCityOptions(() => {
                    return regencies.map((regencies: any) => {
                        return {value: regencies.id, label: regencies.name}
                    })
                })
            });
    }, [province]);

    useEffect(() => {
        if(city) fetch(`https://marifmuntaha.github.io/api-wilayah-indonesia/api/districts/${city.value}.json`)
            .then(response => response.json())
            .then((districts) => {
                setDistrictOptions(() => {
                    return districts.map((district: any) => {
                        return {value: district.id, label: district.name}
                    })
                })
            });
    }, [city])

    useEffect(() => {
        if(district) fetch(`https://marifmuntaha.github.io/api-wilayah-indonesia/api/villages/${district.value}.json`)
            .then(response => response.json())
            .then((villages) => {
                setVillageOptions(() => {
                    return villages.map((village: any) => {
                        return {value: village.id, label: village.name}
                    })
                })
            });
    }, [district]);

    return (
        <Row className="gy-0">
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="province">Provinsi</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="province"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Provinsi"
                                    options={provinceOptions}
                                    value={field.value}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="province" className="form-control" />
                                {errors.province && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="city">Kota/Kabupaten</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="city"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Kota/Kabupaten"
                                    options={cityOptions}
                                    value={field.value}
                                    isDisabled={!province}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="city" className="form-control" />
                                {errors.city && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="district">Kecamatan</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="district"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Kecamatan"
                                    options={districtOptions}
                                    value={field.value}
                                    isDisabled={!city}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="district" className="form-control" />
                                {errors.district && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group col-md-6">
                <label className="form-label" htmlFor="village">Kelurahan/Desa</label>
                <div className="form-control-wrap">
                    <Controller
                        control={control}
                        name="village"
                        rules={{required: true}}
                        render={({field}) => (
                            <React.Fragment>
                                <RSelect
                                    placeholder="Pilih Kelurahan/Desa"
                                    options={villageOptions}
                                    value={field.value}
                                    isDisabled={!district}
                                    onChange={(selectedOption) => field.onChange(selectedOption)}
                                />
                                <input type="hidden" id="village" className="form-control" />
                                {errors.village && <span className="invalid">Kolom tidak boleh kosong</span>}
                            </React.Fragment>
                        )}/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" htmlFor="street">Jalan/Gedung</label>
                <div className="form-control-wrap">
                    <input
                        type="text"
                        className="form-control"
                        id="street"
                        placeholder="Ex. Perum Mutiara Hati 2 Blok C No 7"
                        {...register("street", {required: true})}
                    />
                    {errors.street && <span className="invalid">Kolom tidak boleh kosong</span>}
                </div>
            </div>
        </Row>
    )
}

export default Address;