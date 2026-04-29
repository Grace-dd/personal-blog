import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PrivacySettingsCard from "../components/PrivacySettingsCard";
import ThemeLanguageBar from "../components/ThemeLanguageBar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import {
  fetchCurrentProfile,
  updateCurrentPassword,
  updateCurrentProfile,
  uploadAvatar
} from "../services/authService";

const defaultProfile = {
  username: "",
  email: "",
  displayName: "",
  bio: "",
  avatarUrl: ""
};

const defaultSettings = {
  profileVisibility: "public",
  showEmail: false,
  allowNotifications: true,
  searchableProfile: true
};

export default function SettingsPage() {
  const [profileForm, setProfileForm] = useState(defaultProfile);
  const [privacySettings, setPrivacySettings] = useState(defaultSettings);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetchCurrentProfile();
        setProfileForm({
          username: response.data.username || "",
          email: response.data.email || "",
          displayName: response.data.displayName || "",
          bio: response.data.bio || "",
          avatarUrl: response.data.avatarUrl || ""
        });
        setPrivacySettings(response.data.settings || defaultSettings);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load settings");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      const response = await uploadAvatar(file);
      setProfileForm((prev) => ({ ...prev, avatarUrl: response.data.avatarUrl }));
      setMessage("Avatar uploaded successfully");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to upload avatar");
    }
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await updateCurrentProfile({
        ...profileForm,
        settings: privacySettings
      });
      setProfileForm({
        username: response.data.username,
        email: response.data.email,
        displayName: response.data.displayName,
        bio: response.data.bio,
        avatarUrl: response.data.avatarUrl
      });
      setPrivacySettings(response.data.settings || defaultSettings);
      setMessage("Profile updated successfully");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await updateCurrentPassword(passwordForm);
      setPasswordForm({ currentPassword: "", newPassword: "" });
      setMessage(response.message);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to update password");
    } finally {
      setPasswordSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="page-wrap py-6 sm:py-10">
        <Card className="p-8">Loading settings...</Card>
      </main>
    );
  }

  return (
    <main className="page-wrap py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/profile">
          <Button variant="secondary">Back to profile</Button>
        </Link>
        <ThemeLanguageBar />
      </div>

      {message ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {message}
        </div>
      ) : null}

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-[var(--text)]">Edit Profile</h1>
          <form className="mt-8 space-y-6" onSubmit={handleProfileSubmit}>
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[var(--surface-strong)] text-3xl font-bold uppercase text-[var(--muted)]">
                {profileForm.avatarUrl ? (
                  <img
                    src={profileForm.avatarUrl}
                    alt={profileForm.displayName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profileForm.displayName?.slice(0, 1) || profileForm.username?.slice(0, 1)
                )}
              </div>
              <label className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
                Upload Avatar
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </label>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Input
                label="Username"
                value={profileForm.username}
                onChange={(event) =>
                  setProfileForm((prev) => ({ ...prev, username: event.target.value }))
                }
              />
              <Input
                label="Email"
                type="email"
                value={profileForm.email}
                onChange={(event) =>
                  setProfileForm((prev) => ({ ...prev, email: event.target.value }))
                }
              />
            </div>

            <Input
              label="Display Name"
              value={profileForm.displayName}
              onChange={(event) =>
                setProfileForm((prev) => ({ ...prev, displayName: event.target.value }))
              }
            />

            <Textarea
              label="Bio"
              rows={5}
              value={profileForm.bio}
              onChange={(event) =>
                setProfileForm((prev) => ({ ...prev, bio: event.target.value }))
              }
            />

            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </Card>

        <div className="space-y-8">
          <PrivacySettingsCard value={privacySettings} onChange={setPrivacySettings} />

          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[var(--text)]">Change Password</h2>
            <form className="mt-6 space-y-5" onSubmit={handlePasswordSubmit}>
              <Input
                label="Current Password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(event) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    currentPassword: event.target.value
                  }))
                }
              />
              <Input
                label="New Password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(event) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    newPassword: event.target.value
                  }))
                }
              />

              <Button type="submit" disabled={passwordSaving}>
                {passwordSaving ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
