import { Link } from "react-router-dom";

function HowItWorks() {
    const steps = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
            title: "Choose Your Scenario",
            description: "Storytelling, presentation, pitch, or practice with coaching questions.",
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M15 10L19.553 7.724C19.7054 7.64784 19.8748 7.61188 20.045 7.61953C20.2152 7.62718 20.3806 7.67818 20.5256 7.76782C20.6706 7.85746 20.7902 7.98278 20.8733 8.13184C20.9563 8.2809 20.9999 8.44876 21 8.619V15.381C20.9999 15.5512 20.9563 15.7191 20.8733 15.8682C20.7902 16.0172 20.6706 16.1425 20.5256 16.2322C20.3806 16.3218 20.2152 16.3728 20.045 16.3805C19.8748 16.3881 19.7054 16.3522 19.553 16.276L15 14M5 18H13C14.1046 18 15 17.1046 15 16V8C15 6.89543 14.1046 6 13 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
            title: "Start Practicing",
            description: "Step into a realistic virtual room with AI-powered avatar audiences.",
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
            title: "Get Feedback & Improve",
            description: "Receive AI precision + human coach insight to know exactly what to fix.",
        },
    ];

    return (
        <section className="bg-white px-10 lg:px-20 py-28">
            <div className="max-w-6xl mx-auto">
                {/* Heading */}
                <div className="text-center mb-16 space-y-4">
                    <div className="px-3 py-3 flex gap-2 items-center w-max border rounded-[6px] bg-white border-[#E1E5E7] mx-auto">
                        <svg
                            width="16"
                            height="16"
                            className="h-4 w-4"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6.0714 3.63167C6.47007 2.46501 8.08207 2.42967 8.55474 3.52567L8.59474 3.63234L9.13274 5.20567C9.25603 5.5665 9.45527 5.89668 9.71702 6.17396C9.97877 6.45123 10.2969 6.66915 10.6501 6.81301L10.7947 6.86701L12.3681 7.40434C13.5347 7.80301 13.5701 9.41501 12.4747 9.88767L12.3681 9.92768L10.7947 10.4657C10.4338 10.5889 10.1035 10.7881 9.82608 11.0498C9.54869 11.3116 9.33067 11.6298 9.18674 11.983L9.13274 12.127L8.5954 13.701C8.19674 14.8677 6.58474 14.903 6.11274 13.8077L6.0714 13.701L5.53407 12.1277C5.41086 11.7667 5.21165 11.4364 4.9499 11.159C4.68814 10.8816 4.36993 10.6636 4.01674 10.5197L3.87274 10.4657L2.2994 9.92834C1.13207 9.52967 1.09674 7.91767 2.19274 7.44567L2.2994 7.40434L3.87274 6.86701C4.23356 6.74371 4.56374 6.54447 4.84102 6.28272C5.11829 6.02097 5.33621 5.7028 5.48007 5.34967L5.53407 5.20567L6.0714 3.63167Z"
                                fill="#4C5C75"
                            />
                        </svg>
                        <p className="small">HOW IT WORKS</p>
                    </div>
                    <h4 className="h-max font-montreal leading-snug">It's simpler than you think.</h4>
                </div>

                {/* 3 Step Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-gunmetal flex items-center justify-center">
                                {step.icon}
                            </div>
                            <h6 className="font-montreal font-semibold text-lg">{step.title}</h6>
                            <p className="text-dark-electric-blue leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex justify-center mt-14 gap-4 flex-wrap">
                    {/* Signups paused — was: <Link to="/auth/signup"> */}
                    <Link to="/auth/login">
                        <button className="flex gap-2 py-4 px-8 items-center justify-center rounded-lg bg-[#64BA9F] text-white font-semibold">
                            <p>Start Practicing</p>
                            <svg
                                width="15"
                                height="18"
                                viewBox="0 0 15 18"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M11.0243 6.32818C11.1897 6.32894 11.3481 6.39499 11.4651 6.51196C11.5821 6.62893 11.6481 6.78737 11.6489 6.95279L11.6489 12.8453C11.6518 12.9292 11.6379 13.0128 11.6078 13.0912C11.5778 13.1696 11.5322 13.2411 11.4739 13.3015C11.4156 13.3619 11.3458 13.4099 11.2685 13.4427C11.1913 13.4755 11.1082 13.4924 11.0243 13.4924C10.9403 13.4924 10.8573 13.4755 10.78 13.4427C10.7027 13.4099 10.6329 13.3619 10.5746 13.3015C10.5163 13.2411 10.4708 13.1696 10.4407 13.0912C10.4107 13.0128 10.3967 12.9292 10.3996 12.8453L10.3996 8.46128L4.39513 14.4658C4.27792 14.583 4.11895 14.6489 3.95319 14.6489C3.78743 14.6489 3.62846 14.583 3.51125 14.4658C3.39404 14.3486 3.32819 14.1896 3.32819 14.0239C3.32819 13.8581 3.39404 13.6991 3.51125 13.5819L9.51576 7.5774L5.1317 7.5774C4.96986 7.57169 4.81655 7.50338 4.70408 7.38687C4.59161 7.27035 4.52875 7.11473 4.52875 6.95279C4.52875 6.79085 4.59161 6.63523 4.70408 6.51871C4.81655 6.4022 4.96986 6.33389 5.1317 6.32818L11.0243 6.32818Z"
                                    fill="white"
                                />
                            </svg>
                        </button>
                    </Link>

                    <Link to="https://youtu.be/9wngYuqKK7Q?si=dyYU2qiEH9TXYM2R" target="_blank">
                        <button className="flex gap-2 py-4 px-8 items-center justify-center rounded-lg bg-[#EDEDED] hover:bg-[#D4D4D4] text-[#253141] font-semibold">
                            <p>
                                {" "}
                                View EngageX<sup>®</sup> in Action{" "}
                            </p>
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
