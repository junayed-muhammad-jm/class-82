import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useUpdateMutation, useViewCategoryQuery } from "@/redux/modules/category/category.api";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";



// 🧩 Validation Schema
const formSchema = z.object({
    title: z.string().min(1, "Category title is required"),
});

export default function EditCategory() {

    const [update] = useUpdateMutation()

    const params = useParams();


    const { data } = useViewCategoryQuery(params.id)





    const navigate = useNavigate()

    const form = useForm<z.infer<typeof formSchema>>({
        defaultValues: {
            title: ""
        },
        resolver: zodResolver(formSchema),
    });
    const onSubmit = async (data: z.infer<typeof formSchema>) => {

        try {
            const res = await update({ data, id: params.id }).unwrap()
            if (res.status == "success") {
                toast.success("✅ Category created successfully!");
                navigate("/me/all-categories")
            }
            navigate('/me/all-categories')

        } catch (error) {
            toast.error("Something error")
            console.log(error);

        }
    };
    useEffect(() => {
        if (data) {
            console.log(data);
            form.setValue("title", data.data.title)

        }
    }, [data, form])

    return (
        <div className="p-6 md:p-10">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Update Category
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Add a new category to organize your dashboard content.
                    </p>
                </div>
            </div>

            <Separator className="mb-8" />

            {/* Main Content */}
            <Card className="max-w-lg shadow-sm border bg-background">
                <CardHeader>
                    <CardTitle className="text-lg font-semibold">
                        New Category Details
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Category Title</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter category name"
                                                {...field}
                                                className="focus-visible:ring-1 focus-visible:ring-primary"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="flex justify-end">
                                <Button
                                    type="submit"
                                    className="px-6 font-medium"
                                >
                                    Update Category
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
