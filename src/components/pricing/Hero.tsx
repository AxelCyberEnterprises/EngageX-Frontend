function Hero() {
    return (
        <section className="relative overflow-hidden">
            <div className="relative flex flex-col font-montserrat">
                {/* Blurred glow behind the hero text — sized to the section instead of a full screen */}
                <svg
                    width="1439"
                    height="581"
                    className="absolute inset-0 h-full w-full pointer-events-none"
                    aria-hidden="true"
                    viewBox="0 0 1439 581"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <g filter="url(#filter0_f_1151_3939)">
                        <ellipse cx="720.5" cy="290" rx="529.5" ry="331" fill="#EFF6FC" />
                    </g>
                    <defs>
                        <filter
                            id="filter0_f_1151_3939"
                            x="-9"
                            y="-241"
                            width="1459"
                            height="1062"
                            filterUnits="userSpaceOnUse"
                            colorInterpolationFilters="sRGB"
                        >
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_1151_3939" />
                        </filter>
                    </defs>
                </svg>

                <div className="relative w-full gap-y-12 flex flex-col items-center px-6 pt-20 pb-12 lg:pt-28 lg:pb-16">
                    <div>
                        {/* Original pricing copy — restore when pricing is shown again
                        <p className="big mx-auto text-center text-[#64BA9F]">Tailored price for our users</p>

                        <div className="lg:w-[50%] text-center mx-auto space-y-4 flex flex-col items-center">
                            <h1 className="h-max font-montreal leading-snug">
                                Become a better speaker <br /> with our tailored plans
                            </h1>
                            <p className="big">
                                Our plans ensure flexibility and affordability, making sure you get the best value for
                                your specific speech improvement needs
                            </p>
                        </div> */}
                        <p className="big mx-auto text-center text-[#64BA9F]">
                            Why EngageX<sup>®</sup>
                        </p>

                        <div className="lg:w-[50%] text-center mx-auto space-y-4 flex flex-col items-center">
                            <h1 className="h-max font-montreal leading-snug">
                                Everything you need <br /> to speak with confidence
                            </h1>
                            <p className="big">
                                Practice in front of avatar audiences that react in real time, rehearse with your own
                                slides, and get live coach and AI feedback, all in one private, secure platform
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 bg-[#8FA7DF1A] w-max pl-2 pr-6 py-3 rounded-full items-center mx-auto lg:mx-0">
                        <div className="flex">
                            <img
                                src="/assets/profile1.png"
                                alt="profile"
                                className="size-[28.82px] lg:size-8 rounded-full"
                            />
                            <img
                                src="/assets/profile2.png"
                                alt="profile"
                                className="size-[28.82px] lg:size-8 rounded-full -ml-3"
                            />
                            <img
                                src="/assets/profile3.png"
                                alt="profile"
                                className="size-[28.82px] lg:size-8 rounded-full -ml-3"
                            />
                        </div>
                        <p className="">
                            Over <span className="font-semibold">+5k</span> careers impacted
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
