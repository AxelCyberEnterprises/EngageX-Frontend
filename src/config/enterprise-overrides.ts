import abmsCoachingImage from "@/assets/images/jpegs/ABMS-img.jpeg";

/**
 * Per-organization media for the Coaching Room only (not Public Speaking, Pitch or Presentation).
 * Keyed by enterprise id — the number after `?id=` on the admin Organization pages.
 * Anything left out here falls back to the default coaching picture and intro video.
 */
interface CoachingOverride {
    /** Picture shown in the Virtual Environment box on the Coaching Room setup page */
    roomImage?: string;
    /** Intro video shown in the Start Session / Skip Setup pop-up */
    introVideo?: string;
}

export const coachingOverrides: Record<number, CoachingOverride> = {
    // ABMS
    54: {
        roomImage: abmsCoachingImage,
        introVideo:
            "https://engagex-user-content-1234.s3.us-west-1.amazonaws.com/static-videos/intro-videos/ABMS-video.mp4",
    },
};
