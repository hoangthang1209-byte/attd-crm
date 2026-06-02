"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  orderId: string;

  productKey: string;

  productName: string;

  quantity: number;

  unitPrice: number;

  note?: string;
}

export function EditProductModal({
  orderId,

  productKey,

  productName,

  quantity,

  unitPrice,

  note,
}: Props) {
  const [open, setOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [
    productNameValue,
    setProductNameValue,
  ] = useState(productName);

  const [
    quantityValue,
    setQuantityValue,
  ] = useState(
    String(quantity)
  );

  const [
    unitPriceValue,
    setUnitPriceValue,
  ] = useState(
    String(unitPrice)
  );

  const [noteValue, setNoteValue] =
    useState(note || "");

  async function handleSave() {
    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/orders/update-product",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              orderId,

              productKey,

              productName:
                productNameValue,

              quantity:
                quantityValue,

              unitPrice:
                unitPriceValue,

              note: noteValue,
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          "Cannot update product"
        );

        return;
      }

      setOpen(false);

      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <button
          className="
            text-sm
            font-medium
            text-blue-600
            hover:text-blue-700
          "
        >
          Edit
        </button>
      </DialogTrigger>

      <DialogContent>

        <DialogHeader>
          <DialogTitle>
            Edit Product
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Product Name
            </label>

            <Input
              value={
                productNameValue
              }
              onChange={(e) =>
                setProductNameValue(
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Quantity
            </label>

            <Input
              type="number"
              value={
                quantityValue
              }
              onChange={(e) =>
                setQuantityValue(
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Unit Price
            </label>

            <Input
              type="number"
              value={
                unitPriceValue
              }
              onChange={(e) =>
                setUnitPriceValue(
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Note
            </label>

            <Input
              value={noteValue}
              onChange={(e) =>
                setNoteValue(
                  e.target.value
                )
              }
            />
          </div>

          <div className="flex justify-end gap-2">

            <Button
              variant="outline"
              onClick={() =>
                setOpen(false)
              }
            >
              Cancel
            </Button>

            <Button
              onClick={handleSave}
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : "Save"}
            </Button>

          </div>

        </div>

      </DialogContent>
    </Dialog>
  );
}