import { coachingOverrides } from "@/config/enterprise-overrides";
import { useEnterpriseUsers, useFullUserProfile, useUserProfile } from "@/hooks/settings";

/**
 * The Coaching Room picture/video override for the logged-in user's organization, if it has one.
 * The organization is found by matching the user's email, the same way the live coaching room does.
 * Returns an empty object until the data loads, or when the organization has no override.
 */
export function useCoachingOverride() {
    const { data: enterpriseUsers } = useEnterpriseUsers();
    const { data: fullProfile } = useFullUserProfile();
    const { data: profile } = useUserProfile(fullProfile?.results?.[0]?.id);

    const enterpriseId = enterpriseUsers?.results?.find((entry) => entry?.user?.email === profile?.email)?.enterprise
        ?.id;

    return (enterpriseId !== undefined && coachingOverrides[enterpriseId]) || {};
}
