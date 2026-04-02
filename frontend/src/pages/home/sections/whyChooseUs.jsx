import image from "/images/whyChooseUs/Image.png";
import image1 from "/images/whyChooseUs/Image-1.png";
import { ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react";

let WhyChooseUs = () => {
    return (
        <div className='w-100 bg-white my-4'>
            <section className='container m-auto d-flex flex-column flex-xl-row align-items-center gap-4'>
                <div className='d-flex flex-column flex-sm-row gap-4 m-auto p-3'>
                    <img
                        src={image1}
                        alt=''
                        className='rounded-3 h-2/3 object-fit-cover'
                        style={{ height: "66.66%", objectFit: "cover" }}
                    />
                    <img src={image} alt='' className='rounded-3' />
                </div>
                <div className='mb-4 p-4'>
                    <h1 className='display-5 fw-semibold'>
                        100% Trusted <br /> Organic Food Store
                    </h1>
                    <div className='mt-4'>
                        <div className='mb-3'>
                            <h2 className='d-flex align-items-center gap-2 fs-5'>
                                <CheckCircleIcon
                                    weight='fill'
                                    color='limegreen'
                                    size={24}
                                />
                                Healthy & natural food for lovers of healthy
                                food.
                            </h2>
                            <p className='ms-4 text-secondary' style={{ maxWidth: "536px" }}>
                                Ut quis tempus erat. Phasellus euismod bibendum
                                magna non tristique. Pellentesque semper
                                vestibulum elit sed condimentum. Nunc pretium
                                fermentum interdum.
                            </p>
                        </div>
                        <div className='mb-3'>
                            <h2 className='d-flex align-items-center gap-2 fs-5'>
                                <CheckCircleIcon
                                    weight='fill'
                                    color='limegreen'
                                    size={24}
                                />
                                Healthy & natural food for lovers of healthy
                                food.
                            </h2>
                            <p className='ms-4 text-secondary' style={{ maxWidth: "536px" }}>
                                Ut quis tempus erat. Phasellus euismod bibendum
                                magna non tristique. Pellentesque semper
                                vestibulum elit sed condimentum. Nunc pretium
                                fermentum interdum.
                            </p>
                        </div>
                    </div>
                    <button className='btn btn-success d-flex align-items-center px-4 py-2 rounded-pill fw-bold gap-2'>
                        Shop now <ArrowRightIcon />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default WhyChooseUs;