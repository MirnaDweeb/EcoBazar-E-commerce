import {
    ArrowRightIcon,
    ChatIcon,
    PersonIcon,
    TagIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";

let BlogCard = ({data}) => {
    let { image, text, id } = data;
    console.log(image , text , id);
    return (
        <div className='bg-white rounded-3 overflow-hidden h-100'>
            <img src={'/images/blog-images/Image-' + id + '.png'} className='w-100' />
            <div className='px-3 py-3 border border-secondary mb-3'>
                <div className='mb-3'>
                    <div className='d-flex align-items-center justify-content-start gap-2 text-secondary small mb-2'>
                        <TagIcon size={16} /> Foods
                        <PersonIcon size={16} /> By admin
                        <ChatIcon size={16} /> 54 Comments
                    </div>
                    <p className='text-dark small'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Neque quae, voluptate numquam iure iusto
                    </p>
                </div>
                <button className='btn btn-link text-success d-flex align-items-center fw-bold rounded-pill gap-2 text-decoration-none p-0'>
                    Read more <ArrowRightIcon weight='fill' />
                </button>
            </div>
        </div>
    );
};

let LatestBlogs = () => {
    let [blogs, setBlogs] = useState([]);
    let [loading, setIsloading] = useState(true);
    useEffect(() => {
        let getBlogs = async () => {
            let res = await fetch("/blog.json");
            let data = await res.json();
            setBlogs(data.blogs.splice(0,3));
            setIsloading(false);
        };
        getBlogs();
    }, []);
    return (
        <div className='bg-[url(/images/blogs-bg.png)] bg-cover bg-no-repeat py-3 border-bottom border-secondary pb-5'>
            <div className='container m-auto py-3 p-3 p-md-0'>
                <h1 className='fs-2 fw-semibold text-center my-3'>
                    Latest News
                </h1>
                {loading ? (
                    <div className='border border-secondary d-flex align-items-center justify-content-center small rounded-3 w-100' style={{ aspectRatio: "16/9" }}>
                        Loading blogs
                    </div>
                ) : (
                    <div className='row g-4'>
                        {blogs.map((blog, index) => {
                            return (
                                <div className="col-12 col-md-4" key={index}>
                                    <BlogCard data={blog} />
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LatestBlogs;