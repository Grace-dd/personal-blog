import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import AppNavbar from "../components/AppNavbar";
import MediaPreview from "../components/MediaPreview";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Textarea from "../components/ui/Textarea";
import { fetchCurrentUser } from "../services/authService";
import {
  createPost,
  getPostById,
  updatePost,
  uploadFiles
} from "../services/postService";
import { validateFiles, validatePostForm } from "../utils/postValidation";

const emptyForm = {
  title: "",
  summary: "",
  content: "",
  tags: "",
  status: "published"
};

export default function PostEditorPage({ mode }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentUser, setCurrentUser] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [media, setMedia] = useState([]);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(mode === "edit");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCurrentUser().then((response) => setCurrentUser(response.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (mode !== "edit" || !id) {
      setLoading(false);
      return;
    }

    getPostById(id)
      .then((response) => {
        const post = response.data;
        setForm({
          title: post.title || "",
          summary: post.summary || "",
          content: post.content || "",
          tags: (post.tags || []).join(", "),
          status: post.status || "published"
        });
        setMedia(post.media || []);
      })
      .catch((requestError) => {
        setError(requestError.response?.data?.message || "Failed to load post");
      })
      .finally(() => setLoading(false));
  }, [id, mode]);

  const pendingNames = useMemo(
    () => pendingFiles.map((file) => file.name).join(", "),
    [pendingFiles]
  );

  const handleUpload = async () => {
    if (!pendingFiles.length) {
      setError("Please choose files before uploading");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const response = await uploadFiles(pendingFiles);
      setMedia((prev) => [...prev, ...response.data]);
      setPendingFiles([]);
      setMessage("Files uploaded successfully");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to upload files");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validatePostForm(form);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        media: JSON.stringify(media),
        coverImage: media.find((item) => item.type === "image")?.url || ""
      };
      const response =
        mode === "edit" ? await updatePost(id, payload) : await createPost(payload);
      navigate(`/posts/${response.data._id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen pb-10">
      <AppNavbar
        currentUser={currentUser}
        rightSlot={
          <Link to="/">
            <Button variant="ghost">{t("editor.backToPosts")}</Button>
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-6">
        {loading ? (
          <Card className="p-8">{t("common.loading")}</Card>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="p-8 md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                {mode === "edit" ? t("editor.editEyebrow") : t("editor.createEyebrow")}
              </p>
              <h1 className="mt-4 text-4xl font-bold text-[var(--text)]">
                {mode === "edit" ? t("editor.editTitle") : t("editor.createTitle")}
              </h1>

              {message ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  {message}
                </div>
              ) : null}
              {error ? (
                <div className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <Input
                  label={t("editor.title")}
                  value={form.title}
                  onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                  placeholder={t("editor.placeholderTitle")}
                />
                <Input
                  label={t("editor.summary")}
                  value={form.summary}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, summary: event.target.value }))
                  }
                  placeholder={t("editor.placeholderSummary")}
                />
                <Textarea
                  label={t("editor.content")}
                  rows={14}
                  value={form.content}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, content: event.target.value }))
                  }
                  placeholder={t("editor.placeholderContent")}
                />
                <div className="grid gap-6 md:grid-cols-2">
                  <Input
                    label={t("editor.tags")}
                    value={form.tags}
                    onChange={(event) => setForm((prev) => ({ ...prev, tags: event.target.value }))}
                    placeholder={t("editor.placeholderTags")}
                  />
                  <Select
                    label={t("editor.status")}
                    value={form.status}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, status: event.target.value }))
                    }
                    options={[
                      { value: "published", label: t("filters.statusPublished") },
                      { value: "draft", label: t("filters.statusDraft") }
                    ]}
                  />
                </div>
                <Button type="submit" disabled={saving}>
                  {saving
                    ? t("common.loading")
                    : mode === "edit"
                      ? t("editor.update")
                      : t("editor.publish")}
                </Button>
              </form>
            </Card>

            <div className="space-y-8">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-[var(--text)]">
                  {t("editor.uploadTitle")}
                </h2>
                <p className="mt-3 text-[var(--muted)]">
                  {t("editor.uploadDescription")}
                </p>

                <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-[var(--line)] bg-[var(--surface-strong)] px-6 py-12 text-center">
                  <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                    {t("editor.chooseFiles")}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,audio/*"
                    className="hidden"
                    onChange={(event) => {
                      const selectedFiles = Array.from(event.target.files || []);
                      const validationError = validateFiles(selectedFiles);
                      if (validationError) {
                        setError(validationError);
                        return;
                      }
                      setPendingFiles(selectedFiles);
                      setError("");
                    }}
                  />
                </label>

                {pendingNames ? (
                  <p className="mt-4 text-sm text-[var(--muted)]">
                    {t("editor.previewPending", { value: pendingNames })}
                  </p>
                ) : null}

                <Button className="mt-5" onClick={handleUpload} disabled={uploading}>
                  {uploading ? t("common.loading") : t("editor.uploadFiles")}
                </Button>
              </Card>

              <Card className="p-8">
                <h2 className="text-2xl font-bold text-[var(--text)]">
                  {t("editor.attachedMedia")}
                </h2>
                {media.length ? (
                  <div className="mt-5 space-y-4">
                    {media.map((item) => (
                      <div key={item.url} className="rounded-[1.5rem] bg-[var(--surface-strong)] p-3">
                        <MediaPreview item={item} />
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <p className="truncate text-sm text-[var(--muted)]">
                            {item.originalName}
                          </p>
                          <Button
                            variant="ghost"
                            className="px-3 py-1 text-rose-600"
                            onClick={() =>
                              setMedia((prev) => prev.filter((entry) => entry.url !== item.url))
                            }
                          >
                            {t("editor.remove")}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-[var(--muted)]">{t("editor.noMedia")}</p>
                )}
              </Card>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
