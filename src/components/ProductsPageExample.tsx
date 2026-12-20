import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Pagination } from "@/components/Pagination";
import { RequirePermission } from "@/components/RequirePermission";
import { usePagination } from "@/frontend/hooks/usePagination";
import { applyFormValidationErrors } from "@/frontend/lib/api/errorMessages";
import {
  useCreateProductMutation,
  useProductsQuery,
  type CreateProductInput,
} from "@/frontend/lib/query/useProducts";

export function ProductsPageExample() {
  const [search, setSearch] = useState("");
  const { page, limit, setPage, resetPage } = usePagination({ initialLimit: 10 });
  const { data, isLoading, isError } = useProductsQuery({ page, limit, search });
  const createMutation = useCreateProductMutation();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateProductInput>({
    defaultValues: { name: "", sku: "", price: 0, stock: 0 },
  });

  async function onSubmit(values: CreateProductInput) {
    try {
      await createMutation.mutateAsync({
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
      });
      reset();
    } catch (err) {
      applyFormValidationErrors(err, setError);
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-white">Products</h1>
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            resetPage();
          }}
          placeholder="Search by name or SKU..."
          className="rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-400"
        />
      </div>

      <RequirePermission permission="products:create">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-5"
        >
          <div>
            <input
              {...register("name", { required: "Name is required" })}
              placeholder="Product name"
              className="w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
          </div>
          <div>
            <input
              {...register("sku", { required: "SKU is required" })}
              placeholder="SKU"
              className="w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            {errors.sku && <p className="mt-1 text-xs text-rose-400">{errors.sku.message}</p>}
          </div>
          <div>
            <input
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              placeholder="Price"
              className="w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            {errors.price && <p className="mt-1 text-xs text-rose-400">{errors.price.message}</p>}
          </div>
          <div>
            <input
              type="number"
              {...register("stock", { valueAsNumber: true })}
              placeholder="Stock"
              className="w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            {errors.stock && <p className="mt-1 text-xs text-rose-400">{errors.stock.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting || createMutation.isPending}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400 disabled:opacity-50"
          >
            {createMutation.isPending ? "Saving..." : "Add Product"}
          </button>
        </form>
      </RequirePermission>

      {isLoading ? (
        <p className="text-sm text-slate-400">Loading products...</p>
      ) : isError ? (
        <p className="text-sm text-rose-400">Failed to load products.</p>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm text-slate-200">
              <thead className="bg-slate-900/80 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {(data?.items ?? []).map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                    <td className="px-4 py-3">{p.sku}</td>
                    <td className="px-4 py-3">{p.price}</td>
                    <td className="px-4 py-3">{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination meta={data?.meta} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
