"use client";
async function page({ params }) {
  const { studentid } = await params;
  return (
    <>
      <div className="min-h-screen">
        <h1>this is umer {studentid}</h1>
      </div>
    </>
  );
}
export default page;
