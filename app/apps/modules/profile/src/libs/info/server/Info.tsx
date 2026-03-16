import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { ProfileInfoSection } from './components/ProfileInfoSection';
import { UserInfoSection } from './components';
import {
  authServiceUserQueryKey,
  createServerTokenProvider,
  getCountries,
  getQueryClient,
  getUser,
  getCities,
} from '@rush88/api';
import { auth } from '@/auth';
import { mapUserToProfile, mapUserToUserInfo } from '../shared';
import { ProfileInfoError } from '../client/components';
import { toTitleCase } from '@rush88/utils';

export const Info = async () => {
  const queryClient = getQueryClient();
  const { provider } = createServerTokenProvider({ auth });

  try {
    const [user, countriesResponse, citiesResponse] = await Promise.all([
      getUser({
        tokenProvider: provider,
        isServer: true,
        forceLegacy: true,
      }),
      getCountries({
        forceLegacy: true,
      }),
      getCities({
        tokenProvider: provider,
        isServer: true,
        forceLegacy: true,
      }),
    ]);

    const countries =
      countriesResponse?.data?.map(country => ({
        id: country.id,
        iso2: country.iso2,
        name: toTitleCase(country.name),
      })) ?? [];

    const cities =
      citiesResponse?.data?.map(city => ({
        id: city.id,
        name: toTitleCase(city.name),
        countryIso2: city.country?.iso2,
      })) ?? [];

    queryClient.setQueryData(
      authServiceUserQueryKey(undefined, { forceLegacy: true }),
      user,
    );

    const profileInfo = mapUserToProfile(user, countries);
    const userInfo = mapUserToUserInfo(user);

    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <div className="px-4 py-6">
          <UserInfoSection data={userInfo} />

          <div
            role="separator"
            className="bg-primary-1250 mx-auto mt-14 mb-8 h-0.5 w-full max-w-7xl"
          />

          <ProfileInfoSection
            data={profileInfo}
            countries={countries}
            cities={cities}
          />
        </div>
      </HydrationBoundary>
    );
  } catch (error) {
    // Log for observability; UI shows a simple fallback

    console.error('[Info] Failed to load profile info', error);

    return <ProfileInfoError />;
  }
};
