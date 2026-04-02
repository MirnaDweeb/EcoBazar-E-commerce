import stateBg from "/images/state-bg.png";

let StateDisplayCard = ({ title, subTitle }) => {
    return (
        <div className='p-3 text-center bg-dark bg-opacity-75 text-center'>
            <p className='fs-1 lg:display-4 text-success'> {title}</p>
            <p className='fs-6 text-white'>{subTitle}</p>
        </div>
    );
};

export default function Statistics() {
    let stateData = [
        {
            title: "37+",
            subTitle: "Years of Hard Work",
        },
        {
            title: "500k+",
            subTitle: "Happy Customer",
        },
        {
            title: "28+",
            subTitle: "Qualified Team Member",
        },
        {
            title: "750k+",
            subTitle: "Monthly Orders",
        },
    ];
    return (
        <div
            className='bg-no-repeat bg-cover'
            style={{ backgroundImage: `url(${stateBg})` }}
        >
            <section className='py-4 g-4 row p-3 container m-auto'>
                {stateData.map((item, index) => {
                    let { title, subTitle } = item;
                    return (
                        <div className="col-12 col-sm-6 col-lg-3" key={index}>
                            <StateDisplayCard title={title} subTitle={subTitle} />
                        </div>
                    );
                })}
            </section>
        </div>
    );
}