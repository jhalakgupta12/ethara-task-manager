import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Task";

export async function GET() {
  await connectDB();

  const tasks = await Task.find().sort({
    createdAt: -1,
  });

  return Response.json(tasks);
}

export async function POST(req) {
  await connectDB();

  const body = await req.json();

  const task = await Task.create(body);

  return Response.json(task);
}

export async function DELETE(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);

  const id = searchParams.get("id");

  await Task.findByIdAndDelete(id);

  return Response.json({
    message: "Task Deleted Successfully",
  });
}