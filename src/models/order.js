import mongoose from "mongoose";

const OrderSchema =
  new mongoose.Schema(
    {
      email: String,

      amount: Number,

      reference: String,

      status: String,
    },
    { timestamps: true }
  );

export default
  mongoose.models.Order ||
  mongoose.model(
    "Order",
    OrderSchema
  );