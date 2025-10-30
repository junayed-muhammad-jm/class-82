import { BackgroundPattern } from "@/components/ui/background-pattern";


import BlogCategory from "@/module/blogs/category/Category";
import MainSection from "@/page/home/MainSection";





const Banner = () => {
    return (
       <>
        <div className="min-h-screen flex items-center justify-center  text-[#DC8E43]">
            <BackgroundPattern />

            <div className="relative z-10 text-center ">

                <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
                    Customized Shadcn UI Blocks & Components
                </h1>
                <p className="mt-6 md:text-lg">
                    Explore a collection of Shadcn UI blocks and components, ready to
                    preview and copy. Streamline your development workflow with
                    easy-to-implement examples.
                </p>
                   <div className="w-full">
                 <BlogCategory/>
            </div>
             
            </div>
         
            
        </div>
        <MainSection/>
       </>
       
    );
};

export default Banner;
