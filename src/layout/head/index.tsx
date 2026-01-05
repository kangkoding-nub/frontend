import { Helmet } from "react-helmet";

const Head = ({ title } : {title?: string}) => {
    return (
        <Helmet>
            <title>{title ? title + " | " : null}Sistem PMB MI Al Islam Saripan</title>
        </Helmet>
    );
};

export default Head;
