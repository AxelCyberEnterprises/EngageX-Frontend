import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

interface Params {
    post: {
        img: string;
        date: string;
        download?: boolean;
        title: string;
        summary: string;
        video?: boolean;
        link?: string;
        buttonText?: string;
    };
}

function PressCard({ post }: Params) {
    return (
        <div className="w-full lg:w-[25rem] space-y-6">
            <div className="h-[25rem] w-full lg:w-[25rem] relative overflow-clip object-cover">
                {post.video ? (
                    <video
                        className="absolute h-full w-full object-cover"
                        controls
                        controlsList="nodownload"
                        onContextMenu={(e) => e.preventDefault()}
                    >
                        <source src={post.img} type="video/mp4" />
                    </video>
                ) : post.link ? (
                    <img src={post.img} className="absolute h-full w-full object-contain" alt={post.title} />
                ) : (
                    <img src={post.img} className="absolute h-full w-full object-cover" alt={post.title} />
                )}
            </div>
            <div className="space-y-3">
                <div>{/* <small className="text-green-sheen">{post.date}</small> */}</div>
                <div className="flex justify-between items-center">
                    <h6>{post.title}</h6>
                    {post.link ? (
                        <a
                            href={post.link}
                            target="_blank"
                            className="bg-black text-white py-2 px-4 text-sm  hover:bg-black/90 rounded-lg"
                        >
                            {post.buttonText ? post.buttonText : "Click"}
                        </a>
                    ) : !post.download ? (
                        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M7 21L17 11M17 11H7M17 11V21"
                                stroke="#1A1A1A"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button className="bg-black hover:bg-black/90 rounded-lg">Watch</Button>
                            </PopoverTrigger>
                            <PopoverContent className="p-2 md:mr-0 mr-4 size-fit border-none bgblack overflow-hidden">
                                <iframe
                                    width="560"
                                    height="315"
                                    src="https://www.youtube.com/embed/fEn36uc_ziA?si=2SpJVzTuenoD6Y2J"
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="rounded-md"
                                ></iframe>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
                <p dangerouslySetInnerHTML={{ __html: post.summary }} className="text-[#667085] font-montserrat" />
            </div>
        </div>
    );
}

export default PressCard;
