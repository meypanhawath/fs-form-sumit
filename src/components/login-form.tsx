"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { getCategories, uploadImages, uploadProduct } from "@/lib/data/product";
import { CategoryRequest } from "@/type/categoryRequest";
import { toast } from "sonner";
import { redirect } from "next/navigation";

type ImageFile = {
  file: File;
};

const formSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(25, "Title must be at most 25 characters"),
  price: z.coerce.number(),
  description: z
    .string()
    .min(5, "Description must be at least 5 characters")
    .max(100, "Description must be at most 100 characters"),
  categoryId: z.coerce.number().min(1, "Please choose one category"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ProductForm() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [categories, setCategories] = useState<CategoryRequest[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      categoryId: 0,
    },
  });

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .finally(() => setLoadingCategories(false));
  }, []);

  async function onSubmit(data: FormValues) {
  try {
    console.log("FORM VALUES:", data);

    const imageUrls = await uploadImages(images);
    console.log("IMAGE URLS:", imageUrls);

    const response = {
      title: data.title,
      price: Number(data.price),
      description: data.description,
      categoryId: Number(data.categoryId),
      images: imageUrls,
    };

    console.log("FINAL PAYLOAD:", response);

    await uploadProduct(response);
    toast.success("Product has been added successfully", {position: "top-right"})
    
  } catch (error: any) {
    console.log("ERROR RESPONSE:", error.response?.data);
    toast.error("Unsuccessfully add product", {position: "top-right"})
  }
  redirect("/product")
}

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-8 @container"
    >
      <div className="grid grid-cols-12 gap-4">
        <Controller
          control={form.control}
          name="title"
          render={({ field, fieldState }) => (
            <Field
              className="col-span-12 flex flex-col gap-2"
              data-invalid={fieldState.invalid}
            >
              <FieldLabel>Product Title</FieldLabel>
              <Input type="text" {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="price"
          render={({ field, fieldState }) => (
            <Field
              className="col-span-12 flex flex-col gap-2"
              data-invalid={fieldState.invalid}
            >
              <FieldLabel>Product Price</FieldLabel>
              <Input type="number" {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <Field
              className="col-span-12 flex flex-col gap-2"
              data-invalid={fieldState.invalid}
            >
              <FieldLabel>Description</FieldLabel>
              <Textarea {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="categoryId"
          render={({ field, fieldState }) => (
            <Field
              className="col-span-12 flex flex-col gap-2"
              data-invalid={fieldState.invalid}
            >
              <FieldLabel>Category</FieldLabel>

              <Select
                value={field.value ? String(field.value) : ""}
                onValueChange={(val) => field.onChange(Number(val))}
                disabled={loadingCategories}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={String(cat.id)}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Field className="col-span-12 flex flex-col gap-2">
          <FieldLabel>Product Images</FieldLabel>

          <Input
            type="file"
            multiple
            onChange={(e) => {
              const files = e.target.files;
              if (!files) return;

              const fileArray = Array.from(files).map((file) => ({
                file,
              }));

              setImages(fileArray);
            }}
          />

          {!images.length && (
            <FieldDescription>Upload at least one image</FieldDescription>
          )}
        </Field>

        <div className="col-span-12">
          <Button 
          type="submit" 
          className="w-full" 
          onClick={() => {
          toast.promise<{ name: string }>(
            () =>
              new Promise((resolve) =>
                setTimeout(() => resolve({ name: "Product" }), 2000)
              ),
            {
              loading: "Loading...",
            }
          )
        }
        }
          
        >
            Submit
          </Button>
        </div>
      </div>
    </form>
  );
}
