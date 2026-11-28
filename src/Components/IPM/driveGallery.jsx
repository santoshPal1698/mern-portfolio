import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

/* ============================================================
   CONFIG
   rootFolderId  -> the "IPM Projects" folder ID from your Drive link
   apiKey        -> Google Cloud API key (see setup notes below)
   Create React App: put REACT_APP_GOOGLE_API_KEY=your_key in .env
   ============================================================ */
const DRIVE = {
  rootFolderId: "1JqrZ1jv3iL0g-oDpLGfiLc05U7xTDpXK",
  apiKey: (typeof process !== "undefined" && process.env && process.env.REACT_APP_GOOGLE_API_KEY) || "",
};

const FOLDER_MIME = "application/vnd.google-apps.folder";
const API = "https://www.googleapis.com/drive/v3/files";

const COLORS = {
  primary: "#0f3d2e",
  primaryLight: "#1d6b52",
  accent: "#e0a526",
  light: "#f7f5f0",
  muted: "#6b6b6b",
  white: "#ffffff",
};

const T = {
  en: {
    label: "Project Gallery",
    title: "Photos, Videos & Documents",
    desc: "Live from our Google Drive. Browse each project's photos, videos and PDFs.",
    all: "All Projects",
    general: "General",
    photos: "Photos",
    videos: "Videos",
    docs: "Documents",
    everything: "Everything",
    open: "Open",
    download: "Download",
    loading: "Loading projects…",
    noKey: "Google Drive is not configured. Add REACT_APP_GOOGLE_API_KEY to your .env file.",
    error: "Could not load Drive files. Make sure the folder is shared as \"Anyone with the link\".",
    empty: "No files found here yet.",
    close: "Close",
  },
  hi: {
    label: "प्रोजेक्ट गैलरी",
    title: "फ़ोटो, वीडियो और दस्तावेज़",
    desc: "हमारे Google Drive से सीधे। हर प्रोजेक्ट की फ़ोटो, वीडियो और PDF देखें।",
    all: "सभी प्रोजेक्ट",
    general: "सामान्य",
    photos: "फ़ोटो",
    videos: "वीडियो",
    docs: "दस्तावेज़",
    everything: "सभी",
    open: "खोलें",
    download: "डाउनलोड",
    loading: "प्रोजेक्ट लोड हो रहे हैं…",
    noKey: "Google Drive कॉन्फ़िगर नहीं है। अपनी .env फ़ाइल में REACT_APP_GOOGLE_API_KEY जोड़ें।",
    error: "Drive फ़ाइलें लोड नहीं हो सकीं। जाँचें कि फ़ोल्डर \"Anyone with the link\" पर शेयर है।",
    empty: "यहाँ अभी कोई फ़ाइल नहीं है।",
    close: "बंद करें",
  },
};

/* ============================================================
   DRIVE API HELPERS
   ============================================================ */
async function driveList(q, fields) {
  let files = [];
  let pageToken = "";
  do {
    const params = new URLSearchParams({
      q,
      fields: `nextPageToken,files(${fields})`,
      pageSize: "1000",
      key: DRIVE.apiKey,
      supportsAllDrives: "true",
      includeItemsFromAllDrives: "true",
    });
    if (pageToken) params.set("pageToken", pageToken);

    const res = await fetch(`${API}?${params.toString()}`);
    if (!res.ok) throw new Error(`Drive API error ${res.status}`);
    const data = await res.json();
    files = files.concat(data.files || []);
    pageToken = data.nextPageToken || "";
  } while (pageToken);

  return files;
}

/* Turns a raw Drive file into something the gallery can show */
function classify(file) {
  const mime = file.mimeType || "";
  let kind = null;
  if (mime.startsWith("image/")) kind = "photo";
  else if (mime.startsWith("video/")) kind = "video";
  else if (mime === "application/pdf") kind = "doc";
  if (!kind) return null;

  return {
    id: file.id,
    name: file.name.replace(/\.[^.]+$/, ""),
    kind,
    thumb: `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`,
    preview: `https://drive.google.com/file/d/${file.id}/preview`,
    view: `https://drive.google.com/file/d/${file.id}/view`,
    download: `https://drive.google.com/uc?export=download&id=${file.id}`,
  };
}

async function loadProjects() {
  const fileFields = "id,name,mimeType";

  // 1. Project sub-folders inside the root folder
  const folders = await driveList(
    `'${DRIVE.rootFolderId}' in parents and mimeType='${FOLDER_MIME}' and trashed=false`,
    "id,name"
  );

  // 2. Files inside each sub-folder
  const projects = await Promise.all(
    folders.map(async (folder) => {
      const files = await driveList(
        `'${folder.id}' in parents and mimeType!='${FOLDER_MIME}' and trashed=false`,
        fileFields
      );
      return { id: folder.id, name: folder.name, items: files.map(classify).filter(Boolean) };
    })
  );

  // 3. Files placed directly in the root folder
  const rootFiles = await driveList(
    `'${DRIVE.rootFolderId}' in parents and mimeType!='${FOLDER_MIME}' and trashed=false`,
    fileFields
  );
  const rootItems = rootFiles.map(classify).filter(Boolean);
  if (rootItems.length) {
    projects.push({ id: "root", name: "General", items: rootItems, isGeneral: true });
  }

  return projects.sort((a, b) => a.name.localeCompare(b.name));
}

/* ============================================================
   ANIMATIONS & STYLES
   ============================================================ */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const playPulse = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(224, 165, 38, 0.6); }
  100% { box-shadow: 0 0 0 20px rgba(224, 165, 38, 0); }
`;

const Section = styled.section`
  padding: 110px 0;
  background: ${COLORS.light};
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 44px;

  .label {
    display: inline-block;
    color: ${COLORS.accent};
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-size: 0.85rem;
    margin-bottom: 12px;
  }
  h2 {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    color: ${COLORS.primary};
    font-weight: 800;
  }
  p {
    max-width: 620px;
    margin: 14px auto 0;
    color: ${COLORS.muted};
    line-height: 1.7;
  }
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 14px;
`;

const Pill = styled.button`
  padding: 10px 22px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  background: ${(p) => (p.$active ? COLORS.primary : COLORS.white)};
  color: ${(p) => (p.$active ? COLORS.white : COLORS.primary)};
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Notice = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${COLORS.muted};
  background: ${COLORS.white};
  border-radius: 16px;
  margin-top: 20px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
  margin-top: 30px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 720px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const Tile = styled.article`
  background: ${COLORS.white};
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.07);
  animation: ${fadeUp} 0.5s ease both;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.14);
  }
  &:hover .media img {
    transform: scale(1.06);
  }
`;

const Media = styled.button`
  position: relative;
  width: 100%;
  height: 190px;
  overflow: hidden;
  background: ${COLORS.primary};
  display: block;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  .play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    display: grid;
    place-items: center;
    font-size: 1.3rem;
    animation: ${playPulse} 2s infinite;
  }
  .docIcon {
    height: 100%;
    display: grid;
    place-items: center;
    color: ${COLORS.white};
    font-size: 3.2rem;
  }
`;

const Info = styled.div`
  padding: 16px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;

  .title {
    font-weight: 600;
    color: ${COLORS.primary};
    font-size: 0.95rem;
    line-height: 1.4;
    word-break: break-word;
  }
  .project {
    font-size: 0.8rem;
    color: ${COLORS.muted};
  }
  .actions {
    margin-top: auto;
    display: flex;
    gap: 8px;
  }
  .actions a {
    flex: 1;
    text-align: center;
    padding: 8px 10px;
    border-radius: 50px;
    font-size: 0.82rem;
    font-weight: 600;
    background: ${COLORS.primary};
    color: ${COLORS.white};
    transition: background 0.3s ease;
  }
  .actions a:hover {
    background: ${COLORS.accent};
    color: ${COLORS.primary};
  }
  .actions a.alt {
    background: ${COLORS.light};
    color: ${COLORS.primary};
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(0, 0, 0, 0.88);
  display: grid;
  place-items: center;
  padding: 20px;
  animation: ${fadeUp} 0.3s ease both;

  .box {
    position: relative;
    width: min(1000px, 100%);
    max-height: 90vh;
  }
  .box img,
  .box iframe {
    width: 100%;
    max-height: 85vh;
    object-fit: contain;
    border: 0;
    border-radius: 12px;
    background: #000;
  }
  .box iframe {
    height: min(80vh, 560px);
  }
  .close {
    position: absolute;
    top: -46px;
    right: 0;
    padding: 8px 18px;
    border-radius: 50px;
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    font-weight: 700;
  }
`;

/* ============================================================
   COMPONENT
   ============================================================ */
export default function DriveGallery({ lang = "en" }) {
  const t = T[lang] || T.en;
  const [status, setStatus] = useState("loading"); // loading | ready | error | nokey
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("all");
  const [kind, setKind] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!DRIVE.apiKey) {
      setStatus("nokey");
      return;
    }
    let cancelled = false;
    loadProjects()
      .then((data) => {
        if (!cancelled) {
          setProjects(data);
          setStatus("ready");
        }
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Close lightbox with the Escape key
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const items = projects
    .filter((p) => projectId === "all" || p.id === projectId)
    .flatMap((p) => p.items.map((i) => ({ ...i, project: p.isGeneral ? t.general : p.name })))
    .filter((i) => kind === "all" || i.kind === kind);

  const kinds = [
    { value: "all", label: t.everything },
    { value: "photo", label: t.photos },
    { value: "video", label: t.videos },
    { value: "doc", label: t.docs },
  ];

  const openItem = (item) => {
    if (item.kind === "photo") setLightbox({ type: "photo", src: item.thumb, title: item.name });
    else if (item.kind === "video") setLightbox({ type: "video", src: item.preview, title: item.name });
    else window.open(item.view, "_blank", "noreferrer");
  };

  return (
    <Section id="gallery">
      <Container>
        <Header>
          <span className="label">{t.label}</span>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
        </Header>

        {status === "loading" && <Notice>{t.loading}</Notice>}
        {status === "nokey" && <Notice>{t.noKey}</Notice>}
        {status === "error" && <Notice>{t.error}</Notice>}

        {status === "ready" && (
          <>
            <Pills>
              <Pill $active={projectId === "all"} onClick={() => setProjectId("all")}>
                {t.all}
              </Pill>
              {projects.map((p) => (
                <Pill key={p.id} $active={projectId === p.id} onClick={() => setProjectId(p.id)}>
                  {p.isGeneral ? t.general : p.name}
                </Pill>
              ))}
            </Pills>

            <Pills>
              {kinds.map((k) => (
                <Pill key={k.value} $active={kind === k.value} onClick={() => setKind(k.value)}>
                  {k.label}
                </Pill>
              ))}
            </Pills>

            {items.length === 0 ? (
              <Notice>{t.empty}</Notice>
            ) : (
              <Grid>
                {items.map((item) => (
                  <Tile key={item.id}>
                    <Media onClick={() => openItem(item)} aria-label={item.name}>
                      {item.kind === "doc" ? (
                        <div className="docIcon">📄</div>
                      ) : (
                        <img src={item.thumb} alt={item.name} loading="lazy" />
                      )}
                      {item.kind === "video" && <span className="play">▶</span>}
                    </Media>
                    <Info>
                      <div className="title">{item.name}</div>
                      <div className="project">{item.project}</div>
                      <div className="actions">
                        {item.kind === "doc" ? (
                          <>
                            <a href={item.view} target="_blank" rel="noreferrer">{t.open}</a>
                            <a className="alt" href={item.download} target="_blank" rel="noreferrer">{t.download}</a>
                          </>
                        ) : (
                          <a href={item.view} target="_blank" rel="noreferrer">{t.open}</a>
                        )}
                      </div>
                    </Info>
                  </Tile>
                ))}
              </Grid>
            )}
          </>
        )}
      </Container>

      {lightbox && (
        <Overlay onClick={() => setLightbox(null)}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setLightbox(null)}>
              {t.close} ✕
            </button>
            {lightbox.type === "photo" ? (
              <img src={lightbox.src} alt={lightbox.title} />
            ) : (
              <iframe
                src={lightbox.src}
                title={lightbox.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </Overlay>
      )}
    </Section>
  );
}