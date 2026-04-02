import { faArrowDown, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CaretDownIcon } from "@phosphor-icons/react";
import React from "react";

export default function TopBar() {
    return (
        <div className='bg-success bg-opacity-10 d-none d-sm-block'>
            <div className='d-flex justify-content-between container m-auto py-2'>
                <p className='d-flex gap-2 text-success align-items-center justify-content-center mb-0'>
                    <FontAwesomeIcon icon={faLocationDot} />
                    Store Location: Lincoln- 344, Illinois, Chicago, USA
                </p>
                <div className='d-flex align-items-center gap-3'>
                    <span className='small d-flex align-items-center gap-2 me-3'>
                        Eng <CaretDownIcon size={12} />
                    </span>
                    <span className='small d-flex align-items-center gap-2 me-3'>
                        USD <CaretDownIcon size={12} />
                    </span>
                </div>
            </div>
        </div>
    );
}