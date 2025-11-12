const { Schema, model } = require("mongoose");

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["pending", "in progress", "completed"],
      default: "pending",
    },
    assignee: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    assigneeName: {
      type: String,
      trim: true,
    },
    assigneeEmail: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/.+@.+\..+/, "Please enter a valid email address"],
    },
    dueDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Task = model("Task", taskSchema);

module.exports = Task;
