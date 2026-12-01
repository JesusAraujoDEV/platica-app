import { useState } from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { isErrorWithCode, statusCodes } from "@react-native-google-signin/google-signin";
import { useAuth } from "@/auth/AuthContext";
import { DEVELOPER_ERROR, getGoogleIdToken } from "@/lib/googleIdToken";
import { ApiError } from "@/services/api";

function errorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ApiError) return error.status === 401 ? t("auth.googleRejected") : error.message;
  if (!isErrorWithCode(error)) return t("auth.googleError");
  if (error.code === DEVELOPER_ERROR) return t("auth.googleNotConfigured");
  if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) return t("auth.googlePlayServices");
  return t("auth.googleError");
}

/** "Continue with Google": native account chooser → backend session. Cancelling is silent. */
export function useGoogleLogin(onError: (message: string | null) => void) {
  const { t } = useTranslation();
  const { loginWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);

  const signIn = async () => {
    setBusy(true);
    onError(null);
    try {
      const idToken = await getGoogleIdToken();
      if (idToken) await loginWithGoogle(idToken);
    } catch (error) {
      onError(errorMessage(error, t));
    } finally {
      setBusy(false);
    }
  };

  return { signIn, busy };
}
