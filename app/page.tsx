import VerifyForm from "./verify-form";

export default function Home() {
  return (
    <main className="mx-auto max-w-md px-5 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Certificate verification<span className="text-red-600">.</span>
      </h1>
      <p className="mb-8 mt-3 text-neutral-400">
        Enter the ID printed on a certificate. The full code or the numbers
        alone both work.
      </p>
      <VerifyForm />
    </main>
  );
}