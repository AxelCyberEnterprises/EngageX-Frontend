import { ArrowRight, CircleCheck, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const CONTACT_EMAIL = "info@engagexai.io";
const CAREER_DOCTOR_URL = "https://thecareerdoctorllc.com/";

const clientBenefits = [
    "Interviews, pitches, board updates and keynotes — practiced before they're real.",
    "AI precision plus your coach's insight, tied directly to your coaching goals.",
    "A proprietary platform, available only through client access.",
    "Private by design. Your sessions stay yours.",
];

function ClientAccess() {
    return (
        <section className="bg-white px-6 sm:px-10 lg:px-20 py-28 font-montserrat">
            {/* Header */}
            <div className="text-center mb-16 space-y-5 max-w-3xl mx-auto">
                <div className="px-3 py-2 flex gap-2 items-center w-max border rounded-[6px] bg-white border-[#E1E5E7] mx-auto">
                    <Lock className="h-3.5 w-3.5 text-gunmetal" aria-hidden="true" />
                    <p className="text-sm tracking-wide text-gunmetal">CLIENT ACCESS</p>
                </div>
                <h4 className="font-montreal font-semibold leading-snug text-gunmetal">
                    Reserved for the people we coach.
                </h4>
                <p className="text-dark-electric-blue leading-relaxed">
                    EngageX<sup>®</sup> is now an exclusive part of the coaching experience at Career Doctor, LLC and
                    Career Project USA. It isn't sold off the shelf — it's built into the work you do with us.
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
                {/* Current clients */}
                <div className="rounded-2xl bg-gunmetal text-white p-8 lg:p-10 flex flex-col">
                    <span className="w-max rounded-md bg-white/10 px-3 py-1.5 text-sm tracking-wide">
                        FOR CD &amp; CPUSA CLIENTS
                    </span>
                    <p className="mt-6 text-sm tracking-wider text-sunray">YOUR PRIVATE PRACTICE ROOM</p>
                    <h5 className="mt-2 font-montreal font-semibold leading-tight">
                        Rehearse the moments that move your career, business and leadership forward.
                    </h5>

                    <hr className="my-6 border-white/15" />

                    <ul className="space-y-4">
                        {clientBenefits.map((benefit) => (
                            <li key={benefit} className="flex gap-3 items-start">
                                <CircleCheck className="h-5 w-5 mt-0.5 shrink-0 text-sunray" aria-hidden="true" />
                                <p className="text-white/90">{benefit}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Alumni */}
                <div className="rounded-2xl border border-gunmetal bg-white p-8 lg:p-10 flex flex-col">
                    <span className="w-max rounded-md bg-anti-flash-white px-3 py-1.5 text-sm tracking-wide text-gunmetal">
                        ALUMNI
                    </span>
                    <p className="mt-6 text-sm tracking-wider text-[#2F7D62]">YOUR ACCESS DOESN'T END</p>
                    <h5 className="mt-2 font-montreal font-semibold leading-tight text-gunmetal">
                        Coaching wraps up. Your growth doesn't.
                    </h5>
                    <p className="mt-4 text-dark-electric-blue leading-relaxed">
                        As a Career Doctor alum, you can keep practicing long after your program ends. When your next
                        big moment comes up, your coach can set you up with more sessions.
                    </p>

                    <p className="mt-8 text-sm font-medium text-gunmetal">Ready for more sessions?</p>
                    {/* Email field from the design left out on purpose: the button opens an email instead */}
                    <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("More EngageX sessions")}`}
                        className="mt-3 inline-flex w-full sm:w-max items-center justify-center rounded-lg bg-gunmetal px-6 py-3.5 font-semibold text-white transition-colors hover:bg-chinese-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gunmetal"
                    >
                        Reach out to your coach
                    </a>
                    <p className="mt-3 text-sm text-dark-electric-blue">
                        Your coach will follow up with your access details and next steps.
                    </p>

                    <hr className="my-6 border-bright-gray" />

                    <p className="text-dark-electric-blue">
                        Already a client?{" "}
                        <Link to="/auth/login" className="text-[#2F7D62] underline underline-offset-2">
                            Sign in
                        </Link>{" "}
                        to start practicing.
                    </p>
                </div>
            </div>

            {/* Footer line */}
            <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-2 text-center">
                <p className="text-dark-electric-blue">
                    Not a client yet? EngageX<sup>®</sup> comes with coaching.
                </p>
                <a
                    href={CAREER_DOCTOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2F7D62] underline underline-offset-4"
                >
                    Explore Career Doctor coaching
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}

export default ClientAccess;
