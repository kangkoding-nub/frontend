import {GENDER_OPTIONS} from "@/common/constants/student";

export const getGender = (value: string|undefined) => {
    const gender = GENDER_OPTIONS.find((item) => item.value === value);
    if (gender) return gender.label;
    else return 'null';
}