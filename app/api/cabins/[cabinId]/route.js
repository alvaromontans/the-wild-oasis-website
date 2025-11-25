import { getBookedDatesBycabin_id, getCabin } from "@/app/_lib/data-service";

export async function GET(request, { params }) {
  const { cabin_id } = params;

  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabin_id),
      getBookedDatesBycabin_id(cabin_id),
    ]);

    return Response.json({ cabin, bookedDates });
  } catch {
    return Response.json({ message: "Cabin not found" });
  }
}

// export async function POST() {}
