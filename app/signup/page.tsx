import PageView from "@/components/page-view";
import SignupForm from "@/components/signup-form";

export const metadata = { title: "Start your trial — TallyDesk" };

export default function Signup() {
  return (
    <div className="mx-auto max-w-md">
      <PageView event="signup_view" />
      <h1 className="text-3xl font-bold tracking-tight">Start your trial</h1>
      <p className="mt-2 text-slate-600">
        Two fields, no card. Your workspace is ready in seconds.
      </p>
      <SignupForm />
    </div>
  );
}
