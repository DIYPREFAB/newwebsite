import axios from "axios";
import config from "../../config";
import staticBlogs from "../data/staticBlogs";
import { getPost } from "../components/blogthread/blogData";

// /blog/:slug only renders posts that exist in blogData.js. Never hand the list pages (and their "Read More" links) a slug
// that would land on "We could not find that post".
const renderable = (list = []) => list.filter((b) => b?.slug && getPost(b.slug));

const BlogServices = {};

BlogServices.blogList = (query) => {
    return new Promise((resolve) => {
        axios.get(`${config.apiUrl}/api/blogs${query}`)
            .then(response => {
                const list = response?.data?.data;
                if (Array.isArray(list)) {
                    const data = renderable(list);
                    return resolve({ ...response, data: { ...response.data, data, pagination: { ...response.data.pagination, total: data.length } } });
                }
                resolve(response);
            })
            .catch(() => {
                // API failed — return static blog data formatted as the frontend expects
                const formattedResponse = {
                    data: {
                        status: true,
                        data: renderable(staticBlogs),
                        pagination: {
                            total: renderable(staticBlogs).length,
                            per_page: 10,
                            current_page: 1,
                            total_pages: 1
                        }
                    }
                };
                resolve(formattedResponse);
            });
    });
};

BlogServices.blogBySlug = (params) => {
    return new Promise((resolve) => {
        if (!params?.slug) {
            return resolve({ data: { status: false, message: "No slug provided" } });
        }
        
        axios.get(`${config.apiUrl}/api/blog/${params.slug}`)
            .then(response => {
                resolve(response);
            })
            .catch(() => {
                // API failed — find static blog by slug
                const blog = staticBlogs.find(b => b.slug === params.slug);
                if (blog) {
                    resolve({
                        data: {
                            status: true,
                            data: blog
                        }
                    });
                } else {
                    resolve({
                        data: {
                            status: false,
                            message: "Blog not found"
                        }
                    });
                }
            });
    });
};

export default BlogServices;
