import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

let SectionTitleBar = ({ title, nextPageLink }) => {
    return (
        <div className='d-flex align-items-center justify-content-between container m-auto mb-3 mt-4 w-100 px-3 px-md-0'>
            <h1 className='section-heading fs-2 fw-semibold mb-0'>{title}</h1>
            <Link
                to={nextPageLink}
                className='d-flex align-items-center justify-content-center gap-2 fs-5 text-success text-decoration-none'
            >
                <span>View all</span> <ArrowRightIcon />
            </Link>
        </div>
    );
};

export default SectionTitleBar;