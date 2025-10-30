import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { Link } from "react-router";

const Blogs = () => {
    return (
        <div className="justify-between max-w-(--breakpoint-xl) mx-auto ">
             <h2 className="text-3xl font-bold tracking-tight text-center  text-[#DC8E43]">Our latest blogs</h2>
     

            <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 px-4 gap-10">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <Card key={i} className="shadow-none overflow-hidden rounded-md py-0 relative">
                        <Badge className="absolute top-10 right-10 rotate-45 rounded-none px-10 uppercase translate-x-1/2 -translate-y-1/2">
                            Most Popular
                        </Badge>
                        <CardHeader className="p-0">
                            <div className="aspect-video bg-muted w-full border-b" />
                        </CardHeader>
                        <CardContent className="pb-6">
                            <div className="flex items-center gap-3">
                                <Badge className="bg-primary/5 text-primary hover:bg-primary/5 shadow-none">
                                    Technology
                                </Badge>
                                <span className="font-medium text-xs text-[#DC8E43]">
                                    5 min read
                                </span>
                            </div>

                            <h3 className="mt-4 text-[1.35rem]  text-[#DC8E43]">
                                A beginner&apos;s guide to blackchain for engineers
                            </h3>
                            <p className="mt-2 text-muted-foreground">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                Suspendisse varius enim in eros.
                            </p>

                            <Button  className="mt-6  ">
                               <Link to={"/blog-page"}> Read more </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Blogs;
