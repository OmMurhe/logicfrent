import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import { useAdminAuth } from "../context/AdminAuthContext";
import { formatAdminDateTime } from "../utils/adminDate";
import type { AdminProfile } from "../types/admin.types";

export default function AdminProfilePage() {
  const { updateUser } = useAdminAuth();

  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [fullName, setFullName] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await adminApi.getProfile();
        if (!active) return;
        setProfile(data);
        setFullName(data.fullName);
      } catch (err) {
        if (active) {
          setLoadError(
            err instanceof Error
              ? err.message
              : "Unable to load profile."
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  async function saveProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProfileError("");
    setProfileMessage("");
    setIsSavingProfile(true);

    try {
      const updated = await adminApi.updateProfile(fullName.trim());
      setProfile(updated);
      setFullName(updated.fullName);
      updateUser(updated.fullName);
      setProfileMessage("Profile updated successfully.");
    } catch (err) {
      setProfileError(
        err instanceof Error
          ? err.message
          : "Unable to update profile."
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPasswordError("");
    setPasswordMessage("");

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await adminApi.changePassword(
        currentPassword,
        newPassword
      );
      if (!response.ok) throw new Error(response.message);

      setPasswordMessage(response.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(
        err instanceof Error
          ? err.message
          : "Unable to change password."
      );
    } finally {
      setIsChangingPassword(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-sm">
            <UserRound size={22} />
          </div>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#071d38] sm:text-2xl">
              Account Profile &amp; Security
            </h2>
            <p className="m-0 mt-0.5 text-sm text-slate-500">
              Manage your administrator details and password.
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-8 text-sm font-semibold text-slate-600">
          <Loader2 size={18} className="animate-spin" />
          Loading profile...
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700"
        >
          <AlertCircle size={18} />
          {loadError}
        </div>
      ) : profile ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Account details */}
          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="m-0 text-base font-extrabold text-[#071d38]">
              Account Information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <Mail size={16} className="text-blue-600" />
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="m-0 break-all text-sm font-semibold text-slate-900">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <ShieldCheck size={16} className="text-emerald-600" />
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Role
                  </p>
                  <p className="m-0 text-sm font-semibold text-slate-900">
                    {profile.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <Clock size={16} className="text-slate-500" />
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Last Login
                  </p>
                  <p className="m-0 text-sm font-semibold text-slate-900">
                    {formatAdminDateTime(profile.lastLoginAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <Clock size={16} className="text-slate-500" />
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Account Created
                  </p>
                  <p className="m-0 text-sm font-semibold text-slate-900">
                    {formatAdminDateTime(profile.createdAt)}
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => void saveProfile(e)}
              className="space-y-3 border-t border-slate-200 pt-4"
            >
              <label
                htmlFor="profile-fullname"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Full Name
              </label>
              <input
                id="profile-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                maxLength={150}
                required
                disabled={isSavingProfile}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              />

              {profileMessage && (
                <p
                  role="status"
                  className="m-0 flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
                >
                  <CheckCircle2 size={15} />
                  {profileMessage}
                </p>
              )}
              {profileError && (
                <p
                  role="alert"
                  className="m-0 flex items-center gap-1.5 text-xs font-semibold text-rose-700"
                >
                  <AlertCircle size={15} />
                  {profileError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSavingProfile}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] px-5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                {isSavingProfile && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                Save Changes
              </button>
            </form>
          </section>

          {/* Change password */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="m-0 text-base font-extrabold text-[#071d38]">
              Change Password
            </h3>
            <p className="mb-5 mt-1 text-xs text-slate-500">
              Changing your password signs out other active sessions.
            </p>

            <form
              onSubmit={(e) => void changePassword(e)}
              className="space-y-3.5"
            >
              <div>
                <label
                  htmlFor="current-password"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Current Password
                </label>
                <input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="current-password"
                  maxLength={256}
                  required
                  disabled={isChangingPassword}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                />
              </div>

              <div>
                <label
                  htmlFor="new-password"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={12}
                  maxLength={256}
                  required
                  disabled={isChangingPassword}
                  placeholder="Min 12 chars with upper, lower & digit"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-new-password"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Confirm New Password
                </label>
                <input
                  id="confirm-new-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  autoComplete="new-password"
                  minLength={12}
                  maxLength={256}
                  required
                  disabled={isChangingPassword}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                />
              </div>

              {passwordMessage && (
                <p
                  role="status"
                  className="m-0 flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
                >
                  <CheckCircle2 size={15} />
                  {passwordMessage}
                </p>
              )}
              {passwordError && (
                <p
                  role="alert"
                  className="m-0 flex items-center gap-1.5 text-xs font-semibold text-rose-700"
                >
                  <AlertCircle size={15} />
                  {passwordError}
                </p>
              )}

              <button
                type="submit"
                disabled={isChangingPassword}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] px-5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                {isChangingPassword && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                Update Password
              </button>
            </form>
          </section>
        </div>
      ) : null}
    </div>
  );
}
