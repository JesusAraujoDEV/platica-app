import { GoogleSignin, isSuccessResponse } from "@react-native-google-signin/google-signin";

/** Android `CommonStatusCodes.DEVELOPER_ERROR`, as the native module reports it. */
export const DEVELOPER_ERROR = "10";

/**
 * Opens the Google account chooser and returns an ID token whose audience is the
 * web client ID, so `POST auth/google-login` verifies it unchanged. `null` = user cancelled.
 */
export async function getGoogleIdToken(): Promise<string | null> {
  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID;
  if (!webClientId?.endsWith(".apps.googleusercontent.com")) {
    throw Object.assign(new Error("EXPO_PUBLIC_GOOGLE_CLIENT_ID is not set"), { code: DEVELOPER_ERROR });
  }
  GoogleSignin.configure({ webClientId });
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) return null;
  // ponytail: the backend JWT is the session; dropping Google's lets the next sign-in pick another account.
  await GoogleSignin.signOut();
  return response.data.idToken;
}
