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
}

export function AddProductModal({
  orderId,
}: Props) {
  const [open, setOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [productName, setProductName] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [unitPrice, setUnitPrice] =
    useState("");

  const [note, setNote] =
    useState("");

  async function handleSave() {
    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/orders/add-product",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              orderId,
              productName,
              quantity,
              unitPrice,
              note,
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          "Cannot add product"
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
        <Button>
          + Add Product
        </Button>
      </DialogTrigger>

      <DialogContent>

        <DialogHeader>
          <DialogTitle>
            Add Product
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Product Name
            </label>

            <Input
              value={productName}
              onChange={(e) =>
                setProductName(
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
              value={quantity}
              onChange={(e) =>
                setQuantity(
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
              value={unitPrice}
              onChange={(e) =>
                setUnitPrice(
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
              value={note}
              onChange={(e) =>
                setNote(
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