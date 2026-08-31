import PageView from "@/components/page-view";
import { SignupExperiment } from "@/components/signup-form-progressive";

export const metadata = { title: "Start your trial — TallyDesk" };

export default function Signup() {
  return (
    <div className="mx-auto max-w-md">
      <PageView event="signup_view" />
      <h1 className="text-3xl font-bold tracking-tight">Start your trial</h1>
      <SignupExperiment />
    </div>
  );
}
