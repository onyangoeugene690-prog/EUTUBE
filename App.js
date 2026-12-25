const {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo
} = React;

// --- Embedded CSS Styles ---
const APP_STYLES = `
:root {
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    --font-heading: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

    --bg-main: #f8fafc;
    --card-bg: #ffffff;

    --text-dark: #0f172a;
    --text-medium: #334155;
    --text-muted: #64748b;

    --primary-brand: #00c853;
    --primary-hover: #00a844;
    --primary-glow: transparent;

    --border-sharp: #cbd5e1;
    --border-light: #e2e8f0;

    --shadow-8k: 0 10px 30px -5px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04);
}

html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
    box-sizing: border-box;
    overflow-x: hidden;
    max-width: 100vw;
}

*, *:before, *:after {
    box-sizing: inherit;
}

body {
    font-family: var(--font-primary);
    background-color: var(--bg-main);
    color: var(--text-dark);
    margin: 0;
    padding: clamp(12px, 3vw, 32px) 0;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-height: 100vh;
    min-height: 100dvh;
    line-height: 1.5;
    letter-spacing: -0.011em;
    overflow-x: hidden;
    max-width: 100vw;
}

.container {
    width: min(1120px, calc(100% - 32px));
    max-width: 100%;
    min-width: 0;
    background: var(--card-bg);
    padding: clamp(1rem, 4vw, 2.8rem);
    border-radius: 20px;
    border: 1px solid var(--border-light);
    box-shadow: var(--shadow-8k);
    box-sizing: border-box;
    overflow: hidden;
}

header {
    text-align: center;
    margin-bottom: 2.2rem;
}

header h1 {
    font-family: var(--font-heading);
    font-size: 3.2rem;
    font-weight: 900;
    margin: 0 0 0.6rem 0;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 16px;
    letter-spacing: -0.035em;
}

.logo-wrapper {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    min-width: 0;
    position: relative;
    margin-left: calc(-1 * clamp(1rem, 4vw, 2.8rem));
    margin-right: calc(-1 * clamp(1rem, 4vw, 2.8rem));
    gap: 14px 24px;
    background-color: #3d1956;
    padding: 10px 22px;
    border-radius: 0;
    box-shadow: 0 4px 18px rgba(61, 25, 86, 0.25), 0 0 0 100vmax #3d1956;
    clip-path: inset(0 -100vmax);
}

.brand-description {
    flex: 1 1 320px;
    min-width: 0;
    color: #ffffff;
    font-size: 0.98rem;
    font-weight: 500;
    overflow-wrap: anywhere;
}

.logo-text {
    color: #ffffff;
    -webkit-text-fill-color: #ffffff;
    -webkit-text-stroke: 0;
    text-shadow: none;
    filter: none;
    display: inline-block;
    position: relative;
    padding: 0.04em 0.16em;
    border-radius: 0.18em;
    background: #2563eb;
    box-shadow: none;
    transform: none;
}

.logo-mark {
    width: 0.95em;
    height: 0.95em;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    border-radius: 50%;
    background: #00c853;
    border: none;
    color: #fff;
    font-size: inherit;
    box-shadow: none;
    transform: none;
    transition: transform 0.2s ease, background-color 0.2s ease;
    cursor: pointer;
}

.logo-mark:hover {
    background: #00a844;
    transform: scale(1.05);
    box-shadow: none;
}

.logo-mark i {
    font-size: 0.48em;
    transform: translateX(0.06em);
    color: #ffffff;
    -webkit-text-fill-color: #ffffff;
    filter: none;
    text-shadow: none;
}

.install-app-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #2563eb;
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 8px 16px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    margin-left: auto;
    white-space: nowrap;
}

.install-app-btn:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.install-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.65);
    backdrop-filter: blur(4px);
    display: grid;
    place-items: center;
    z-index: 10000;
    padding: 20px;
    animation: fadeIn 0.2s ease-out;
}

.install-modal {
    background: #ffffff;
    border-radius: 16px;
    max-width: 520px;
    width: 100%;
    padding: 24px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.25);
    position: relative;
    color: #0f172a;
    text-align: left;
}

.install-modal h3 {
    margin-top: 0;
    margin-bottom: 12px;
    font-size: 1.35rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.install-modal-close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: transparent;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    color: #64748b;
    padding: 4px;
}

.install-steps {
    list-style: none;
    padding: 0;
    margin: 16px 0;
}

.install-steps li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 14px;
    font-size: 0.95rem;
    line-height: 1.45;
}

.install-steps li i {
    color: #2563eb;
    font-size: 1.2rem;
    margin-top: 2px;
    flex-shrink: 0;
}

header p {
    color: var(--text-medium);
    font-size: 1.08rem;
    font-weight: 500;
    margin: 0;
    letter-spacing: -0.015em;
}

.search-box-placeholder {
    height: 58px;
    margin-bottom: 1.8rem;
}

.search-box {
    display: flex;
    align-items: stretch;
    gap: 0;
    margin-bottom: 1.8rem;
    position: relative;
    background: #ffffff;
    border: 2px solid #000000;
    border-radius: 16px;
    padding: 0;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
    transition: transform 0.25s ease, opacity 0.25s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-box:focus-within {
    border-color: #000000;
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.12), 0 6px 18px rgba(0, 0, 0, 0.08);
}

.search-box.sticky {
    position: fixed;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    width: min(1120px, calc(100% - 32px));
    z-index: 9999;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    padding: 0;
    border-radius: 16px;
    border: 2px solid #000000;
    box-shadow: 0 16px 36px -6px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.1);
    margin-bottom: 0;
    animation: stickySlideDown 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes stickySlideDown {
    from {
        opacity: 0;
        transform: translate(-50%, -24px) scale(0.98);
    }
    to {
        opacity: 1;
        transform: translate(-50%, 0) scale(1);
    }
}

.search-box-wrapper {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    width: 100%;
}

.search-suggestions-dropdown {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    background: #ffffff;
    border: 1px solid var(--border-light);
    border-radius: 12px;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.15);
    z-index: 1000;
    overflow: hidden;
    list-style: none;
    margin: 0;
    padding: 6px 0;
}

.search-suggestion-item {
    padding: 10px 18px;
    font-size: 0.96rem;
    font-weight: 500;
    color: var(--text-dark);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: background 0.15s ease;
}

.search-suggestion-item i {
    color: var(--text-muted);
    font-size: 0.85rem;
}

.search-suggestion-item:hover,
.search-suggestion-item.active {
    background: #f1f5f9;
    color: #2563eb;
}

.search-suggestion-item.active i {
    color: #2563eb;
}

.header-action-group {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;
}

.playlist-header-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #ffffff;
    color: #000000;
    border: 1px solid #cbd5e1;
    padding: 8px 16px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    white-space: nowrap;
}

.playlist-header-btn i {
    color: #000000;
}

.playlist-header-btn:hover {
    background: #f8fafc;
    color: #000000;
    border-color: #94a3b8;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.playlist-badge {
    background: #000000;
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 800;
    border-radius: 10px;
    padding: 1px 7px;
}

.player-nav-btns {
    display: flex;
    align-items: center;
    gap: 10px;
}

.player-nav-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: #0f172a;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.88rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.player-nav-btn:hover:not(:disabled) {
    background: #2563eb;
    transform: translateY(-1px);
}

.player-nav-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.player-counter {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--text-medium);
    padding: 0 4px;
}

.add-playlist-btn {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    color: #000000;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.15s ease;
}

.add-playlist-btn i {
    color: #000000;
}

.add-playlist-btn:hover {
    background: #f8fafc;
    color: #000000;
    border-color: #000000;
}

.playlist-modal {
    background: #ffffff;
    border-radius: 16px;
    max-width: 620px;
    width: 100%;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    padding: 24px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.25);
    position: relative;
    color: #0f172a;
    text-align: left;
}

.playlist-modal h3 {
    margin-top: 0;
    margin-bottom: 16px;
    font-size: 1.35rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.playlist-create-form {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.playlist-create-input {
    flex: 1;
    padding: 10px 14px;
    border: 1px solid var(--border-sharp);
    border-radius: 8px;
    font-size: 0.95rem;
    outline: none;
}

.playlist-create-input:focus {
    border-color: #2563eb;
}

.playlist-list {
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: 50vh;
    padding-right: 4px;
}

.playlist-card {
    border: 1px solid var(--border-light);
    border-radius: 12px;
    padding: 14px;
    background: #f8fafc;
}

.playlist-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.playlist-card-title {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
}

.playlist-card-actions {
    display: flex;
    gap: 8px;
}

.playlist-item-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #ffffff;
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    font-size: 0.88rem;
    margin-bottom: 6px;
}

.playlist-item-title {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 320px;
}

#home-btn {
    flex-shrink: 0;
    align-self: stretch;
    padding: 14px 20px;
    background-color: #0f172a;
    color: #ffffff;
    border: none;
    border-right: 2px solid #000000;
    border-radius: 14px 12px 12px 14px;
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: 1.02rem;
    letter-spacing: -0.01em;
    cursor: pointer;
    transition: background-color 0.15s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow: none;
    white-space: nowrap;
}

#home-btn:hover {
    background-color: #2563eb;
    border-right-color: #000000;
}

#home-btn:active {
    background-color: #1d4ed8;
}

#video-url {
    flex: 1;
    width: 100%;
    min-width: 0;
    padding: 14px 18px;
    border: none;
    border-radius: 0;
    font-family: var(--font-primary);
    font-size: 1.02rem;
    font-weight: 500;
    color: var(--text-dark);
    background: transparent;
    outline: none;
    transition: background-color 0.2s ease;
}

#video-url::placeholder {
    color: var(--text-muted);
    font-weight: 400;
}

#video-url:focus {
    border-color: transparent;
    box-shadow: none;
}

#download-btn {
    flex-shrink: 0;
    align-self: stretch;
    padding: 14px 24px;
    background-color: #00c853;
    color: #ffffff;
    border: none;
    border-left: 2px solid #000000;
    border-radius: 12px 14px 14px 12px;
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: 1.02rem;
    letter-spacing: -0.01em;
    cursor: pointer;
    transition: background-color 0.15s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    box-shadow: none;
}

#download-btn:hover {
    background-color: #00a844;
    border-left-color: #000000;
    transform: none;
    box-shadow: none;
}

#download-btn:active {
    transform: none;
    box-shadow: none;
}

.category-tags {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 1.8rem;
}

.tag-btn {
    min-width: 0;
    max-width: 100%;
    padding: 9px 20px;
    border: 1.5px solid var(--border-sharp);
    background-color: #ffffff;
    color: var(--text-dark);
    border-radius: 24px;
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: 0.92rem;
    letter-spacing: -0.01em;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 7px;
}

.tag-btn:hover {
    background-color: #f1f5f9;
    border-color: #94a3b8;
    color: var(--text-dark);
}

.tag-btn.active {
    background-color: var(--primary-brand);
    color: #ffffff;
    border-color: var(--primary-brand);
    box-shadow: none;
}

.status-message {
    margin-bottom: 0.6rem;
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: -0.01em;
    min-height: 26px;
    text-align: center;
}

.auto-fetch-container {
    display: flex;
    justify-content: center;
    margin-top: 4px;
}

.auto-fetch-btn {
    padding: 8px 18px;
    border: 1.5px solid var(--primary-brand);
    background: rgba(0, 200, 83, 0.08);
    color: var(--primary-brand);
    border-radius: 20px;
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.auto-fetch-btn:hover {
    background: var(--primary-brand);
    color: #ffffff;
    box-shadow: none;
}

.auto-fetch-btn.paused {
    border-color: var(--border-sharp);
    background: #f1f5f9;
    color: var(--text-muted);
}

.section-heading {
    margin-top: 2.2rem;
    margin-bottom: 1.2rem;
    border-bottom: 2px solid var(--border-light);
    padding-bottom: 0.6rem;
}

.section-heading h2 {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--text-dark);
    margin: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    letter-spacing: -0.02em;
}

.section-heading h2 i {
    color: var(--primary-brand);
}

.search-results.grid-view {
    display: grid;
    min-width: 0;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
    gap: 22px;
    margin-top: 1.2rem;
}

.load-more-trigger {
    grid-column: 1 / -1;
    justify-self: center;
    margin: 8px 0 18px;
    padding: 12px 24px;
    border: 1px solid var(--border-sharp);
    border-radius: 999px;
    background: #ffffff;
    color: var(--text-medium);
    font: 600 0.95rem var(--font-primary);
    cursor: pointer;
}

.load-more-trigger:hover:not(:disabled) {
    border-color: var(--primary-brand);
    color: var(--primary-brand);
}

.load-more-trigger:disabled {
    cursor: wait;
}

.video-card {
    min-width: 0;
    background: #ffffff;
    border: 1.5px solid var(--border-light);
    border-radius: 14px;
    overflow: hidden;
    transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;
}

.video-card:hover {
    transform: translateY(-5px);
    border-color: var(--border-sharp);
    box-shadow: 0 12px 24px -4px rgba(15, 23, 42, 0.12);
}

.video-card-skeleton {
    overflow: hidden;
    pointer-events: none;
}

.skeleton-thumb,
.skeleton-line {
    background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%);
    background-size: 200% 100%;
    animation: video-skeleton-pulse 1.4s ease-in-out infinite;
}

.skeleton-thumb {
    width: 100%;
    aspect-ratio: 16 / 9;
}

.skeleton-details {
    display: grid;
    gap: 12px;
    padding: 16px;
}

.skeleton-line {
    height: 14px;
    border-radius: 7px;
}

.skeleton-line.short {
    width: 60%;
}

@keyframes video-skeleton-pulse {
    to {
        background-position: -200% 0;
    }
}

.thumb-container {
    position: relative;
    width: 100%;
    padding-top: 56.25%;
    background: #0f172a;
}

.thumb-container img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.duration-badge {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: rgba(15, 23, 42, 0.92);
    color: #ffffff;
    font-family: var(--font-primary);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    padding: 3px 7px;
    border-radius: 5px;
    backdrop-filter: blur(4px);
}

.card-details {
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
}

.card-details h4 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.35;
    color: var(--text-dark);
    letter-spacing: -0.015em;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 2.7em;
}

.uploader-name, .view-count {
    margin: 0;
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 6px;
}

.video-info {
    min-width: 0;
    background: #ffffff;
    border: 1.5px solid var(--border-sharp);
    border-radius: 16px;
    padding: 1.8rem;
    margin-bottom: 2.2rem;
    box-shadow: var(--shadow-8k);
}

.player-container {
    position: relative;
    width: 100%;
    padding-top: 56.25%;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 1.4rem;
    background: #000;
    border: 1px solid #0f172a;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}

.player-container.sticky-pip {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 380px;
    height: auto;
    aspect-ratio: 16 / 9;
    padding-top: 0;
    z-index: 9998;
    border-radius: 16px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(255, 255, 255, 0.2);
    animation: stickyPipEnter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    margin-bottom: 0;
}

@keyframes stickyPipEnter {
    from {
        opacity: 0;
        transform: translateY(40px) scale(0.88);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.sticky-pip-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    padding: 10px 14px;
    background: linear-gradient(180deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0) 100%);
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 10;
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
}

.player-container.sticky-pip:hover .sticky-pip-overlay,
.player-container.sticky-pip:focus-within .sticky-pip-overlay {
    opacity: 1;
    pointer-events: auto;
}

.sticky-pip-title {
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 240px;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}

.sticky-pip-actions {
    display: flex;
    gap: 6px;
    flex-shrink: 0;
}

.sticky-pip-btn {
    background: rgba(15, 23, 42, 0.85);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 6px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.15s ease;
}

.sticky-pip-btn:hover {
    background: #2563eb;
    border-color: #2563eb;
    transform: scale(1.08);
}

.sticky-pip-btn.close:hover {
    background: #dc2626;
    border-color: #dc2626;
}

.html5-overlay {
    position: absolute;
    inset: 0;
    background: rgba(15, 23, 42, 0.78);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 8;
    color: #ffffff;
    font-weight: 700;
    font-size: 1rem;
    pointer-events: auto;
}

.html5-overlay.play-overlay {
    cursor: pointer;
    background: rgba(15, 23, 42, 0.55);
    transition: background 0.2s ease;
}

.html5-overlay.play-overlay:hover {
    background: rgba(15, 23, 42, 0.35);
}

.play-overlay-circle {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: #00c853;
    display: grid;
    place-items: center;
    font-size: 1.6rem;
    color: #ffffff;
    margin-bottom: 12px;
    box-shadow: 0 4px 20px rgba(0, 200, 83, 0.4);
    transition: transform 0.2s ease, background-color 0.2s ease;
}

.html5-overlay.play-overlay:hover .play-overlay-circle {
    transform: scale(1.1);
    background: #00a844;
}

.html5-spinner {
    font-size: 2.5rem;
    color: #00c853;
    margin-bottom: 12px;
}

.html5-extra-controls {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 10px;
    padding: 10px 14px;
    background: #f8fafc;
    border: 1.5px solid var(--border-light);
    border-radius: 12px;
    width: 100%;
}

.html5-control-group {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--text-dark);
}

.html5-select {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1.5px solid var(--border-sharp);
    background: #ffffff;
    font-size: 0.86rem;
    font-weight: 700;
    color: var(--text-dark);
    outline: none;
    cursor: pointer;
    transition: border-color 0.15s ease;
}

.html5-select:focus {
    border-color: #2563eb;
}

.html5-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    background: #ffffff;
    border: 1.5px solid var(--border-sharp);
    border-radius: 8px;
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--text-dark);
    cursor: pointer;
    transition: all 0.15s ease;
}

.html5-btn:hover {
    background: #f1f5f9;
    border-color: #94a3b8;
    color: #2563eb;
}

.html5-shortcuts-info {
    font-size: 0.78rem;
    color: var(--text-muted);
    font-weight: 500;
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 6px;
}

.player-container iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
}

.player-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 0.9rem;
    margin-bottom: 0.9rem;
    flex-wrap: wrap;
}

.player-tabs {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.player-tab-btn {
    padding: 10px 16px;
    border: 1.5px solid var(--border-sharp);
    background-color: #f8fafc;
    color: var(--text-dark);
    border-radius: 10px;
    font-family: var(--font-primary);
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 7px;
    transition: all 0.2s ease;
}

.player-tab-btn:hover {
    background-color: #f1f5f9;
    border-color: #94a3b8;
}

.player-tab-btn.active {
    background-color: var(--primary-brand);
    color: #ffffff;
    border-color: var(--primary-brand);
    box-shadow: none;
}

.external-yt-btn {
    padding: 10px 16px;
    background-color: #ff0000;
    color: #ffffff;
    border-radius: 10px;
    font-family: var(--font-primary);
    font-size: 0.9rem;
    font-weight: 700;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    transition: background-color 0.2s ease;
}

.external-yt-btn:hover {
    background-color: #cc0000;
    color: #ffffff;
}

.player-notice {
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--text-medium);
    background-color: #f8fafc;
    border: 1.5px solid var(--border-light);
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 1.4rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.player-notice i {
    color: var(--primary-brand);
    font-size: 1.1rem;
}

.details h3 {
    margin: 0 0 10px 0;
    font-family: var(--font-heading);
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--text-dark);
    letter-spacing: -0.02em;
    overflow-wrap: anywhere;
}

.channel-name {
    margin: 0 0 8px 0;
    color: var(--text-medium);
    font-size: 0.98rem;
    font-weight: 600;
}

#video-duration {
    margin: 0 0 18px 0;
    color: var(--text-muted);
    font-size: 0.92rem;
    font-weight: 500;
}

.format-selection-container {
    margin-top: 1.2rem;
    padding-top: 1.2rem;
    border-top: 1.5px dashed var(--border-sharp);
}

.format-selection-container label {
    display: block;
    font-family: var(--font-heading);
    font-weight: 700;
    margin-bottom: 0.7rem;
    color: var(--text-dark);
    font-size: 1.02rem;
    letter-spacing: -0.01em;
}

.format-filter-tabs {
    display: flex;
    gap: 10px;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}

.format-tab {
    padding: 8px 16px;
    border: 1.5px solid var(--border-sharp);
    background-color: #f8fafc;
    color: var(--text-dark);
    border-radius: 20px;
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

.format-tab:hover {
    background-color: #f1f5f9;
    border-color: #94a3b8;
}

.format-tab.active {
    background-color: var(--primary-brand);
    color: #ffffff;
    border-color: var(--primary-brand);
    box-shadow: none;
}

.format-controls {
    display: flex;
    gap: 12px;
    align-items: center;
    min-width: 0;
}

.format-dropdown {
    flex: 1;
    min-width: 0;
    padding: 12px 16px;
    border: 1.5px solid var(--border-sharp);
    border-radius: 10px;
    font-family: var(--font-primary);
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--text-dark);
    outline: none;
    background: #ffffff;
    cursor: pointer;
}

.format-dropdown:focus {
    border-color: var(--primary-brand);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
}

.format-dropdown optgroup {
    font-family: var(--font-heading);
    font-weight: 800;
    color: var(--text-dark);
    padding: 6px 0;
}

.opt-btn {
    padding: 12px 24px;
    border: none;
    background: #00c853;
    color: #ffffff;
    border-radius: 10px;
    cursor: pointer;
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: 0.98rem;
    letter-spacing: -0.01em;
    transition: all 0.15s ease;
    display: flex;
    align-items: center;
    gap: 9px;
    box-shadow: none;
}

.opt-btn:hover {
    background: #00a844;
    transform: translateY(-1px);
    box-shadow: none;
}

footer {
    margin-top: 3.5rem;
    padding: 1.8rem 1.2rem;
    background-color: #0f172a;
    color: #ffffff;
    text-align: center;
    font-size: 0.95rem;
    border-radius: 0 0 20px 20px;
    margin-left: calc(-1 * clamp(1rem, 4vw, 2.8rem));
    margin-right: calc(-1 * clamp(1rem, 4vw, 2.8rem));
    margin-bottom: calc(-1 * clamp(1rem, 4vw, 2.8rem));
    box-shadow: 0 -4px 20px rgba(15, 23, 42, 0.15);
}

footer p {
    margin: 0;
    font-family: var(--font-heading);
    font-weight: 600;
    letter-spacing: 0.02em;
}

@media (max-width: 900px) {
    .container {
        width: min(900px, calc(100% - 24px));
    }
    .video-info {
        padding: clamp(1rem, 3vw, 1.8rem);
    }
    .player-controls {
        align-items: stretch;
    }
    .format-controls {
        align-items: stretch;
    }
}

@media (max-width: 700px) {
    body {
        padding: 8px 0;
    }
    .container {
        width: calc(100% - 16px);
        padding: 0.85rem;
        border-radius: 14px;
        overflow: hidden;
    }
    .logo-wrapper {
        margin-left: -0.85rem;
        margin-right: -0.85rem;
        padding: 10px 14px;
        gap: 10px 14px;
    }
    .header-action-group {
        width: 100%;
        justify-content: flex-start;
        gap: 8px;
        flex-wrap: wrap;
    }
    .header-action-group button {
        flex: 1 1 auto;
        justify-content: center;
    }
    .brand-description {
        flex-basis: 100%;
        font-size: 0.92rem;
    }
    header h1 {
        font-size: clamp(1.8rem, 8vw, 2.2rem);
        gap: 10px;
    }
    header p {
        font-size: 0.98rem;
    }
    .search-box-placeholder {
        height: 110px;
        margin-bottom: 1.8rem;
    }
    .search-box {
        flex-direction: column;
        gap: 0;
        padding: 0;
    }
    .search-box #home-btn {
        border: none;
        border-bottom: 2px solid #000000;
        border-radius: 14px 14px 12px 12px;
        width: 100%;
        padding: 12px;
        justify-content: center;
    }
    .search-box #video-url {
        border-radius: 0;
        padding: 12px 16px;
    }
    .search-box #download-btn {
        border: none;
        border-top: 2px solid #000000;
        border-radius: 12px 12px 14px 14px;
        width: 100%;
        padding: 12px;
        justify-content: center;
        align-self: stretch;
    }
    .search-box.sticky {
        width: calc(100% - 16px);
        top: 8px;
        padding: 0;
        flex-direction: row;
        gap: 0;
    }
    .search-box.sticky #home-btn {
        border: none;
        border-right: 2px solid #000000;
        border-radius: 14px 12px 12px 14px;
        width: auto;
        padding: 10px 14px;
        font-size: 0.88rem;
    }
    .search-box.sticky #video-url {
        padding: 10px 14px;
        font-size: 0.9rem;
        border-radius: 0;
    }
    .search-box.sticky #download-btn {
        border: none;
        border-left: 2px solid #000000;
        border-radius: 12px 14px 14px 12px;
        width: auto;
        padding: 10px 16px;
        font-size: 0.88rem;
        white-space: nowrap;
    }
    #video-url,
    #download-btn {
        width: 100%;
        min-width: 0;
    }
    #download-btn {
        justify-content: center;
    }
    .category-tags {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }
    .tag-btn {
        justify-content: center;
        padding: 8px 10px;
    }
    .video-info {
        padding: 0.85rem;
        border-radius: 12px;
        max-width: 100%;
        box-sizing: border-box;
        overflow: hidden;
        margin-bottom: 1.4rem;
    }
    .player-sentinel {
        width: 100%;
        max-width: 100%;
        min-width: 0;
    }
    .player-container {
        border-radius: 10px;
        margin-bottom: 1rem;
        max-width: 100%;
    }
    .player-container.sticky-pip {
        bottom: 12px;
        right: 8px;
        left: 8px;
        width: auto;
        max-width: calc(100vw - 16px);
        border-radius: 12px;
        box-sizing: border-box;
    }
    .player-controls {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .player-tabs {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .player-tab-btn {
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
        font-size: 0.84rem;
        padding: 9px 12px;
        white-space: normal;
        word-break: break-word;
    }
    .player-nav-btns {
        width: 100%;
        justify-content: space-between;
        gap: 8px;
        box-sizing: border-box;
    }
    .player-nav-btn {
        flex: 1 1 auto;
        justify-content: center;
    }
    .external-yt-btn {
        width: 100%;
        justify-content: center;
        text-align: center;
        box-sizing: border-box;
    }
    .player-notice {
        align-items: flex-start;
        padding: 10px 12px;
        max-width: 100%;
        box-sizing: border-box;
        word-break: break-word;
        overflow-wrap: anywhere;
    }
    .details {
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
    }
    .video-title-bar {
        flex-direction: column;
        align-items: stretch !important;
        gap: 10px !important;
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .video-title-bar h3 {
        width: 100%;
        font-size: 1.15rem !important;
        word-break: break-word;
        overflow-wrap: anywhere;
    }
    .video-title-bar .add-playlist-btn {
        width: 100%;
        justify-content: center;
    }
    .format-selection-container {
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .format-filter-tabs {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        gap: 6px;
        width: 100%;
    }
    .format-tab {
        justify-content: center;
        padding: 8px 10px;
        font-size: 0.82rem;
        width: 100%;
        box-sizing: border-box;
    }
    .format-controls {
        flex-direction: column;
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .format-dropdown,
    .opt-btn {
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }
    .opt-btn {
        justify-content: center;
    }
    footer {
        margin: 2rem -0.85rem -0.85rem;
        padding: 1.4rem 1rem;
        border-radius: 0 0 14px 14px;
    }
}

@media (max-width: 420px) {
    .container {
        width: calc(100% - 10px);
        padding: 0.75rem;
    }
    .video-info {
        padding: 0.65rem;
        margin-bottom: 1.2rem;
    }
    header h1 {
        font-size: 1.6rem;
        gap: 8px;
    }
    .logo-wrapper {
        margin-left: -0.75rem;
        margin-right: -0.75rem;
    }
    .section-heading h2 {
        font-size: 1.15rem;
    }
    .search-results.grid-view {
        grid-template-columns: minmax(0, 1fr);
        gap: 14px;
    }
    .player-tabs {
        grid-template-columns: 1fr;
    }
    .format-filter-tabs {
        gap: 6px;
    }
    .format-tab {
        padding: 7px 9px;
        font-size: 0.8rem;
    }
    footer {
        margin-right: -0.75rem;
        margin-left: -0.75rem;
        margin-bottom: -0.75rem;
    }
}
`;

// --- API Helpers ---
const configuredApiBase = document.querySelector('meta[name="api-base"]')?.content?.trim();
const rawOrigin = typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null' ? window.location.origin : 'http://localhost:5000';
const API_BASE = (configuredApiBase || (window.location.protocol === 'file:' ? 'http://localhost:5000' : rawOrigin)).replace(/\/+$/, '');
const browserSupportsVideo = (() => {
  if (typeof document === 'undefined') return true;
  const video = document.createElement('video');
  return !!video.canPlayType && (video.canPlayType('video/mp4') !== '' || video.canPlayType('video/webm') !== '' || video.canPlayType('video/ogg') !== '');
})();
async function fetchApi(path, params = {}) {
  const url = new URL(`${API_BASE}${path}`, window.location.href);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`The video server returned an invalid response (HTTP ${response.status}).`);
  }
  if (!response.ok || data.error) {
    throw new Error(data.error || `The video server returned HTTP ${response.status}.`);
  }
  return data;
}
function getApiErrorMessage(error) {
  const detail = error instanceof Error ? error.message : String(error);
  if (detail.toLowerCase().includes('failed to fetch') || detail.toLowerCase().includes('networkerror')) {
    return `Could not connect to video server at ${API_BASE}. Please make sure start_server.cmd is running.`;
  }
  return `Error from video server: ${detail}`;
}
function extractVideoId(url) {
  if (!url) return null;
  const clean = url.trim();
  if (/^[0-9A-Za-z_-]{11}$/.test(clean)) {
    return clean;
  }
  const match = clean.match(/(?:v=|\/v\/|\/embed\/|\/shorts\/|\/live\/|youtu\.be\/)([0-9A-Za-z_-]{11})/);
  return match ? match[1] : null;
}

// --- Categories ---
const CATEGORIES = [{
  id: 'trending',
  name: 'Trending',
  icon: 'fas fa-fire'
}, {
  id: 'music',
  name: 'Music',
  icon: 'fas fa-music'
}, {
  id: 'gaming',
  name: 'Gaming',
  icon: 'fas fa-gamepad'
}, {
  id: 'news',
  name: 'News',
  icon: 'fas fa-newspaper'
}, {
  id: 'tech',
  name: 'Tech',
  icon: 'fas fa-laptop-code'
}, {
  id: 'sports',
  name: 'Sports',
  icon: 'fas fa-futbol'
}, {
  id: 'science',
  name: 'Science',
  icon: 'fas fa-flask'
}, {
  id: 'education',
  name: 'Education',
  icon: 'fas fa-graduation-cap'
}, {
  id: 'movies',
  name: 'Movies',
  icon: 'fas fa-film'
}, {
  id: 'comedy',
  name: 'Comedy',
  icon: 'fas fa-face-laugh'
}, {
  id: 'travel',
  name: 'Travel',
  icon: 'fas fa-plane'
}, {
  id: 'cooking',
  name: 'Cooking',
  icon: 'fas fa-utensils'
}, {
  id: 'podcasts',
  name: 'Podcasts',
  icon: 'fas fa-podcast'
}, {
  id: 'animals',
  name: 'Animals',
  icon: 'fas fa-paw'
}];

// --- Default Format Groups Fallback ---
const DEFAULT_FORMAT_GROUPS = [{
  group: '🌟 Best Quality Video Options',
  formats: [{
    id: 'video_best_mp4',
    label: 'Best Quality Available (MP4)'
  }, {
    id: 'video_best_webm',
    label: 'Best Quality Available (WEBM)'
  }, {
    id: 'video_best_mkv',
    label: 'Best Quality Available (MKV)'
  }, {
    id: 'video_best_mov',
    label: 'Best Quality Available (MOV)'
  }, {
    id: 'video_best_avi',
    label: 'Best Quality Available (AVI)'
  }]
}, {
  group: '🎬 Video Resolutions & Formats',
  formats: [{
    id: 'video_4320_mp4',
    label: '8K Ultra HD (4320p) - MP4'
  }, {
    id: 'video_2160_mp4',
    label: '4K Ultra HD (2160p) - MP4'
  }, {
    id: 'video_2160_webm',
    label: '4K Ultra HD (2160p) - WEBM'
  }, {
    id: 'video_2160_mkv',
    label: '4K Ultra HD (2160p) - MKV'
  }, {
    id: 'video_1440_mp4',
    label: '2K QHD (1440p) - MP4'
  }, {
    id: 'video_1440_webm',
    label: '2K QHD (1440p) - WEBM'
  }, {
    id: 'video_1440_mkv',
    label: '2K QHD (1440p) - MKV'
  }, {
    id: 'video_1080_mp4',
    label: '1080p Full HD - MP4'
  }, {
    id: 'video_1080_webm',
    label: '1080p Full HD - WEBM'
  }, {
    id: 'video_1080_mkv',
    label: '1080p Full HD - MKV'
  }, {
    id: 'video_1080_mov',
    label: '1080p Full HD - MOV'
  }, {
    id: 'video_1080_avi',
    label: '1080p Full HD - AVI'
  }, {
    id: 'video_720_mp4',
    label: '720p HD - MP4'
  }, {
    id: 'video_720_webm',
    label: '720p HD - WEBM'
  }, {
    id: 'video_720_mkv',
    label: '720p HD - MKV'
  }, {
    id: 'video_720_avi',
    label: '720p HD - AVI'
  }, {
    id: 'video_720_flv',
    label: '720p HD - FLV'
  }, {
    id: 'video_720_3gp',
    label: '720p HD - 3GP'
  }, {
    id: 'video_480_mp4',
    label: '480p SD - MP4'
  }, {
    id: 'video_480_webm',
    label: '480p SD - WEBM'
  }, {
    id: 'video_480_mkv',
    label: '480p SD - MKV'
  }, {
    id: 'video_480_3gp',
    label: '480p SD - 3GP'
  }, {
    id: 'video_360_mp4',
    label: '360p SD - MP4'
  }, {
    id: 'video_360_webm',
    label: '360p SD - WEBM'
  }, {
    id: 'video_360_3gp',
    label: '360p SD - 3GP'
  }, {
    id: 'video_240_mp4',
    label: '240p SD - MP4'
  }, {
    id: 'video_240_webm',
    label: '240p SD - WEBM'
  }, {
    id: 'video_144_mp4',
    label: '144p SD - MP4'
  }, {
    id: 'video_144_webm',
    label: '144p SD - WEBM'
  }]
}, {
  group: '🎵 Audio Only Formats',
  formats: [{
    id: 'audio_mp3',
    label: 'High Quality MP3 Audio (320kbps)'
  }, {
    id: 'audio_m4a',
    label: 'High Quality M4A / AAC Audio'
  }, {
    id: 'audio_wav',
    label: 'Uncompressed WAV Audio'
  }, {
    id: 'audio_flac',
    label: 'Lossless FLAC Audio'
  }, {
    id: 'audio_ogg',
    label: 'OGG / Vorbis Audio'
  }, {
    id: 'audio_webm',
    label: 'WEBM / Opus Audio'
  }, {
    id: 'audio_aac',
    label: 'AAC Audio'
  }]
}];
function Header({
  playlistsCount,
  onOpenPlaylists,
  onGoHome
}) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  useEffect(() => {
    if ((window.matchMedia && window.matchMedia('(display-mode: standalone)')?.matches) || (window.navigator && window.navigator.standalone === true)) {
      setIsInstalled(true);
    }
    const handleBeforeInstallPrompt = e => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);
  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(choiceResult => {
        if (choiceResult.outcome === 'accepted') {
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
      });
    } else {
      setShowInstallModal(true);
    }
  };
  return /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("div", {
    className: "logo-wrapper"
  }, /*#__PURE__*/React.createElement("h1", {
    onClick: onGoHome,
    style: {
      cursor: 'pointer'
    },
    title: "Go to Home Screen"
  }, /*#__PURE__*/React.createElement("span", {
    className: "logo-mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play"
  })), /*#__PURE__*/React.createElement("span", {
    className: "logo-text"
  }, "EuTube")), /*#__PURE__*/React.createElement("p", {
    className: "brand-description"
  }, "Fetch, stream, and save high quality 8K, 4K, WEBM, MP4 and MP3 EuTube videos and audios."), /*#__PURE__*/React.createElement("div", {
    className: "header-action-group"
  }, /*#__PURE__*/React.createElement("button", {
    className: "playlist-header-btn",
    onClick: onGoHome,
    title: "Go to Home Screen"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-home"
  }), " Home"), /*#__PURE__*/React.createElement("button", {
    className: "playlist-header-btn",
    onClick: onOpenPlaylists,
    title: "View & Manage Playlists"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-list"
  }), " Playlists ", /*#__PURE__*/React.createElement("span", {
    className: "playlist-badge"
  }, playlistsCount || 0)), !isInstalled && /*#__PURE__*/React.createElement("button", {
    className: "install-app-btn",
    onClick: handleInstallClick,
    title: "Download / Install EuTube as an App"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-download"
  }), " Install App"))), showInstallModal && /*#__PURE__*/React.createElement("div", {
    className: "install-modal-overlay",
    onClick: () => setShowInstallModal(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "install-modal",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "install-modal-close",
    onClick: () => setShowInstallModal(false)
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })), /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-download",
    style: {
      color: '#2563eb'
    }
  }), " Download EuTube as an App"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.95rem',
      color: '#475569',
      marginBottom: '16px'
    }
  }, "You can install and run EuTube directly as a native desktop or mobile app using your browser's Progressive Web App feature!"), /*#__PURE__*/React.createElement("ul", {
    className: "install-steps"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    className: "fab fa-chrome"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Google Chrome / Brave:"), " Click the ", /*#__PURE__*/React.createElement("strong", null, "Install EuTube"), " icon ", /*#__PURE__*/React.createElement("i", {
    className: "fas fa-download"
  }), " in your address bar, or click Menu \u2794 Install EuTube...")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    className: "fab fa-edge"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Microsoft Edge:"), " Click the ", /*#__PURE__*/React.createElement("strong", null, "App Available"), " icon in the address bar, or click Menu \u2794 Apps \u2794 Install EuTube.")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    className: "fab fa-safari"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Safari / iOS:"), " Tap the ", /*#__PURE__*/React.createElement("strong", null, "Share"), " icon ", /*#__PURE__*/React.createElement("i", {
    className: "fas fa-share-square"
  }), " \u2794 select ", /*#__PURE__*/React.createElement("strong", null, "Add to Home Screen"), "."))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      marginTop: '20px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "install-app-btn",
    style: {
      background: '#0f172a',
      borderColor: '#0f172a'
    },
    onClick: () => setShowInstallModal(false)
  }, "Got it")))));
}
function SearchBox({
  query,
  setQuery,
  onSearch,
  onGoHome
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isSticky, setIsSticky] = useState(false);
  const searchBoxRef = useRef(null);
  useEffect(() => {
    let lastScrollY = window.pageYOffset;
    let ticking = false;
    const updateSticky = () => {
      const currentScrollY = window.pageYOffset;
      const threshold = 140;
      if (currentScrollY > threshold) {
        if (currentScrollY < lastScrollY - 4) {
          // Scrolling upwards -> Sticky ON
          setIsSticky(true);
        } else if (currentScrollY > lastScrollY + 4) {
          // Scrolling downwards -> Sticky OFF
          setIsSticky(false);
        }
      } else {
        // At page top -> Sticky OFF
        setIsSticky(false);
      }
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateSticky);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = query.trim();
      if (trimmed.length >= 2 && !trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
        fetchApi('/api/suggest', {
          q: trimmed
        }).then(data => {
          if (Array.isArray(data) && data.length > 0) {
            setSuggestions(data.slice(0, 8));
            setShowSuggestions(true);
          } else {
            setSuggestions([]);
            setShowSuggestions(false);
          }
        }).catch(() => {
          setSuggestions([]);
          setShowSuggestions(false);
        });
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);
  useEffect(() => {
    const handleClickOutside = e => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const selectSuggestion = text => {
    setQuery(text);
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onSearch(text);
  };
  const handleKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedIndex(prev => (prev + 1) % suggestions.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
      }
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        e.preventDefault();
        selectSuggestion(suggestions[selectedIndex]);
      } else {
        setShowSuggestions(false);
        onSearch();
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, isSticky && /*#__PURE__*/React.createElement("div", {
    className: "search-box-placeholder",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: `search-box ${isSticky ? 'sticky' : ''}`,
    ref: searchBoxRef
  }, /*#__PURE__*/React.createElement("button", {
    id: "home-btn",
    type: "button",
    onClick: onGoHome,
    title: "Return to Home Screen"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-home"
  }), " Home"), /*#__PURE__*/React.createElement("div", {
    className: "search-box-wrapper"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "video-url",
    "aria-label": "Search video or paste URL",
    placeholder: "Paste YouTube link or search video name...",
    value: query,
    onChange: e => {
      setQuery(e.target.value);
      setSelectedIndex(-1);
    },
    onFocus: () => {
      if (suggestions.length > 0) setShowSuggestions(true);
    },
    onKeyDown: handleKeyDown
  }), showSuggestions && suggestions.length > 0 && /*#__PURE__*/React.createElement("ul", {
    className: "search-suggestions-dropdown"
  }, suggestions.map((item, idx) => /*#__PURE__*/React.createElement("li", {
    key: idx,
    className: `search-suggestion-item ${idx === selectedIndex ? 'active' : ''}`,
    onMouseDown: () => selectSuggestion(item),
    onMouseEnter: () => setSelectedIndex(idx)
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-search"
  }), /*#__PURE__*/React.createElement("span", null, item))))), /*#__PURE__*/React.createElement("button", {
    id: "download-btn",
    onClick: () => {
      setShowSuggestions(false);
      onSearch();
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-search"
  }), " Search / Fetch")));
}
function CategoryTags({
  activeCategory,
  onSelectCategory
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "category-tags"
  }, CATEGORIES.map(cat => /*#__PURE__*/React.createElement("button", {
    key: cat.id,
    className: `tag-btn ${activeCategory === cat.id ? 'active' : ''}`,
    "data-category": cat.id,
    onClick: () => onSelectCategory(cat)
  }, /*#__PURE__*/React.createElement("i", {
    className: cat.icon
  }), " ", cat.name)));
}
function StatusMessage({
  status
}) {
  if (!status || !status.text) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "status-container",
    style: {
      textAlign: 'center',
      marginBottom: '1.4rem'
    }
  }, /*#__PURE__*/React.createElement("div", {
    id: "status",
    className: "status-message",
    style: {
      color: status.color || '#555'
    }
  }, status.loading && /*#__PURE__*/React.createElement("i", {
    className: "fas fa-spinner fa-spin",
    style: {
      marginRight: '8px'
    }
  }), status.text));
}
const VideoPlayerSection = React.memo(function VideoPlayerSection({
  selectedVideo,
  onStatusChange,
  onPrevVideo,
  onNextVideo,
  hasPrev,
  hasNext,
  currentIndex,
  totalCount,
  onAddToPlaylist,
  continuousPlay,
  onToggleContinuousPlay,
  nextVideo,
  onAutoNext
}) {
  const [playerMode, setPlayerMode] = useState('embed');
  const [formatFilter, setFormatFilter] = useState('all');
  const [formatGroups, setFormatGroups] = useState(DEFAULT_FORMAT_GROUPS);
  const [selectedFormatId, setSelectedFormatId] = useState('video_2160_mp4');
  const [directStreamUrl, setDirectStreamUrl] = useState('');
  const [isDirectLoading, setIsDirectLoading] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [isStickyPlayer, setIsStickyPlayer] = useState(false);
  const [dismissSticky, setDismissSticky] = useState(false);
  const videoRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const bgAudioRef = useRef(null);
  const sentinelRef = useRef(null);
  const countdownTimerRef = useRef(null);
  const onAutoNextRef = useRef(onAutoNext);

  useEffect(() => {
    onAutoNextRef.current = onAutoNext;
  }, [onAutoNext]);

  useEffect(() => {
    if (!selectedVideo) {
      setIsStickyPlayer(false);
      return;
    }
    setDismissSticky(false);
    const target = sentinelRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
        setIsStickyPlayer(true);
      } else if (entry.isIntersecting || entry.boundingClientRect.top >= 0) {
        setIsStickyPlayer(false);
      }
    }, {
      threshold: 0
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [selectedVideo]);

  const clearCountdown = useCallback(() => {
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setCountdown(null);
  }, []);

  useEffect(() => {
    clearCountdown();
    setDirectStreamUrl('');
  }, [selectedVideo, clearCountdown]);

  const handleVideoEnded = useCallback(() => {
    if (!continuousPlay) return;
    clearCountdown();
    let secondsLeft = 3;
    setCountdown(secondsLeft);
    countdownTimerRef.current = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        clearCountdown();
        if (onAutoNextRef.current) {
          onAutoNextRef.current();
        }
      } else {
        setCountdown(secondsLeft);
      }
    }, 1000);
  }, [continuousPlay, clearCountdown]);

  const handleVideoEndedRef = useRef(handleVideoEnded);
  useEffect(() => {
    handleVideoEndedRef.current = handleVideoEnded;
  }, [handleVideoEnded]);

  const videoId = useMemo(() => {
    if (!selectedVideo) return null;
    return selectedVideo.id || extractVideoId(selectedVideo.url);
  }, [selectedVideo]);

  const watchUrl = useMemo(() => {
    if (!selectedVideo) return '#';
    return videoId ? `https://www.youtube.com/watch?v=${videoId}` : selectedVideo.url;
  }, [selectedVideo, videoId]);

  const embedUrl = useMemo(() => {
    if (!videoId) return '';
    const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : 'http://localhost:5000';
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1&origin=${encodeURIComponent(origin)}`;
  }, [videoId]);

  const skipTimerRef = useRef(null);
  const consecutiveErrorsRef = useRef(0);
  const isSkippingRef = useRef(false);
  const onNextVideoRef = useRef(onNextVideo);

  useEffect(() => {
    onNextVideoRef.current = onNextVideo;
  }, [onNextVideo]);

  const clearSkipTimer = useCallback(() => {
    if (skipTimerRef.current) {
      clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    isSkippingRef.current = false;
    clearCountdown();
    clearSkipTimer();
    setDirectStreamUrl('');
  }, [selectedVideo, clearCountdown, clearSkipTimer]);

  const triggerAutoSkip = useCallback(reason => {
    if (isSkippingRef.current) return;
    isSkippingRef.current = true;
    consecutiveErrorsRef.current += 1;
    if (consecutiveErrorsRef.current > 5) {
      if (onStatusChange) {
        onStatusChange({
          text: '⚠️ Multiple consecutive videos are unavailable or offline. Playback paused.',
          color: '#dc2626',
          loading: false
        });
      }
      return;
    }
    if (onStatusChange) {
      onStatusChange({
        text: `⚠️ Video unavailable (${reason}). Skipping to next video in queue...`,
        color: '#dc2626',
        loading: false
      });
    }
    clearSkipTimer();
    skipTimerRef.current = setTimeout(() => {
      if (onAutoNextRef.current) {
        onAutoNextRef.current();
      } else if (onNextVideoRef.current) {
        onNextVideoRef.current();
      }
    }, 1500);
  }, [onStatusChange, clearSkipTimer]);

  const handleEmbedPlayerError = useCallback(errorCode => {
    let reason = `Code ${errorCode}`;
    if (errorCode === 100) reason = 'Video removed or private';
    else if (errorCode === 101 || errorCode === 150) reason = 'Embedding disabled by owner';
    else if (errorCode === 2) reason = 'Invalid video ID';
    else if (errorCode === 5) reason = 'HTML5 player playback error';
    triggerAutoSkip(reason);
  }, [triggerAutoSkip]);

  const handleEmbedPlayerErrorRef = useRef(handleEmbedPlayerError);
  useEffect(() => {
    handleEmbedPlayerErrorRef.current = handleEmbedPlayerError;
  }, [handleEmbedPlayerError]);

  // Embed Mode YouTube API & PostMessage listener for auto continuous play on ended
  useEffect(() => {
    if (playerMode !== 'embed' || !videoId) return;
    let ytPlayer = null;
    let isMounted = true;
    let pollInterval = null;
    const handleMessage = e => {
      try {
        let data = e.data;
        if (typeof data === 'string' && (data.includes('onStateChange') || data.includes('onError') || data.includes('infoDelivery'))) {
          data = JSON.parse(data);
        }
        if (data) {
          if (data.event === 'onStateChange' || data.info !== undefined) {
            const st = data.info?.playerState ?? data.info ?? data.state;
            if (st === 0) {
              if (handleVideoEndedRef.current) handleVideoEndedRef.current();
            } else if (st === 1 || st === 3) {
              consecutiveErrorsRef.current = 0;
            }
          }
          if (data.event === 'onError' || data.info?.errorCode !== undefined || data.errorCode !== undefined) {
            const errCode = data.info?.errorCode ?? data.errorCode ?? data.data ?? 100;
            if (handleEmbedPlayerErrorRef.current) handleEmbedPlayerErrorRef.current(errCode);
          }
        }
      } catch (err) {}
    };
    window.addEventListener('message', handleMessage);
    const initPlayer = () => {
      if (!isMounted) return;
      const iframe = document.getElementById('video-player');
      if (iframe && window.YT && window.YT.Player) {
        try {
          ytPlayer = new window.YT.Player('video-player', {
            events: {
              'onReady': () => {
                ytPlayerRef.current = ytPlayer;
              },
              'onStateChange': event => {
                if (event.data === window.YT.PlayerState.ENDED) {
                  if (handleVideoEndedRef.current) handleVideoEndedRef.current();
                } else if (event.data === window.YT.PlayerState.PLAYING || event.data === window.YT.PlayerState.BUFFERING) {
                  consecutiveErrorsRef.current = 0;
                }
              },
              'onError': event => {
                if (isMounted && handleEmbedPlayerErrorRef.current) handleEmbedPlayerErrorRef.current(event.data);
              }
            }
          });
          ytPlayerRef.current = ytPlayer;
        } catch (err) {}
      }
    };
    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      if (!document.getElementById('yt-iframe-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api-script';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
      pollInterval = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(pollInterval);
          pollInterval = null;
          initPlayer();
        }
      }, 500);
    }
    return () => {
      isMounted = false;
      if (pollInterval) clearInterval(pollInterval);
      window.removeEventListener('message', handleMessage);
      if (ytPlayer && typeof ytPlayer.destroy === 'function') {
        try {
          ytPlayer.destroy();
        } catch (err) {}
      }
      ytPlayerRef.current = null;
    };
  }, [handleEmbedPlayerError, playerMode, videoId]);

  // Load available formats when video changes
  useEffect(() => {
    if (!selectedVideo) return;
    let isMounted = true;
    const videoUrl = selectedVideo.url || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : '');
    async function loadFormats() {
      try {
        const data = await fetchApi('/api/formats', {
          url: videoUrl
        });
        if (!isMounted) return;
        if (data.groups && data.groups.length) {
          setFormatGroups(data.groups);
        } else if (data.formats && data.formats.length) {
          setFormatGroups([{
            group: 'Available Formats',
            formats: data.formats
          }]);
        }
      } catch (err) {
        console.warn('Failed to load format list from server:', err);
        if (isMounted) setFormatGroups(DEFAULT_FORMAT_GROUPS);
      }
    }
    loadFormats();
    return () => {
      isMounted = false;
    };
  }, [selectedVideo, videoId]);

  // Switch player mode or load direct HTML5 stream
  useEffect(() => {
    if (!selectedVideo) return;
    if (playerMode === 'direct') {
      let isMounted = true;
      setIsDirectLoading(true);
      setIsBuffering(false);
      setAutoplayBlocked(false);
      if (onStatusChange) onStatusChange({
        text: 'Fetching direct stream for HTML5 Player...',
        color: '#0066cc',
        loading: true
      });
      const targetUrl = selectedVideo.url || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : '');
      fetchApi('/api/stream', {
        url: targetUrl,
        format: selectedFormatId
      }).then(data => {
        if (!isMounted) return;
        setIsDirectLoading(false);
        if (data.transcode_url || data.proxy_url || data.stream_url) {
          const streamPath = data.transcode_url || data.proxy_url;
          const primarySrc = streamPath ? `${API_BASE}${streamPath}` : data.stream_url;
          setDirectStreamUrl(primarySrc);
          if (onStatusChange) onStatusChange({
            text: 'Direct HTML5 stream ready. Enjoy high quality playback!',
            color: '#00c853',
            loading: false
          });
        } else {
          triggerAutoSkip('Direct stream link unavailable');
        }
      }).catch(err => {
        if (!isMounted) return;
        setIsDirectLoading(false);
        triggerAutoSkip('Direct stream error');
      });
      return () => {
        isMounted = false;
      };
    }
  }, [playerMode, selectedVideo, videoId, selectedFormatId, triggerAutoSkip, onStatusChange]);

  // Bind HTML5 Stream to video element & handle playback
  useEffect(() => {
    if (playerMode === 'direct' && directStreamUrl && videoRef.current) {
      const v = videoRef.current;
      v.playbackRate = playbackSpeed;
      v.load();
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setAutoplayBlocked(false);
        }).catch(err => {
          console.warn('HTML5 Video autoplay blocked by browser:', err);
          setAutoplayBlocked(true);
        });
      }
    }
  }, [directStreamUrl, playerMode, playbackSpeed]);

  const handleSpeedChange = newSpeed => {
    setPlaybackSpeed(newSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = newSpeed;
    }
  };

  const handleTogglePiP = async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (videoRef.current && videoRef.current.requestPictureInPicture) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (e) {
      console.warn('PiP notice:', e);
    }
  };

  const handleToggleFullscreen = () => {
    const container = document.getElementById('player-wrapper');
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (videoRef.current && videoRef.current.webkitEnterFullscreen) {
      videoRef.current.webkitEnterFullscreen();
    }
  };

  const handleManualPlay = () => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setAutoplayBlocked(false);
      }).catch(e => console.warn('Manual play attempt:', e));
    }
  };

  // Keyboard shortcuts for HTML5 video player
  useEffect(() => {
    if (playerMode !== 'direct') return;
    const handleKeyDown = e => {
      const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) {
        return;
      }
      const v = videoRef.current;
      if (!v) return;

      if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        if (v.paused) {
          v.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
        } else {
          v.pause();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        v.currentTime = Math.max(0, v.currentTime - 5);
      } else if (e.key === 'ArrowRight' || e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        v.currentTime = Math.min(v.duration || Infinity, v.currentTime + 5);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        v.volume = Math.min(1, v.volume + 0.1);
        setIsMuted(v.muted);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        v.volume = Math.max(0, v.volume - 0.1);
        setIsMuted(v.muted);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        v.muted = !v.muted;
        setIsMuted(v.muted);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerMode]);

  // --- Mobile Background Play & MediaSession API Integration ---
  useEffect(() => {
    if (!selectedVideo) return;
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: selectedVideo.title || 'EuTube Video',
          artist: selectedVideo.uploader || 'EuTube Mobile',
          album: 'EuTube YouTube Container Stream',
          artwork: [{
            src: selectedVideo.thumbnail || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
            sizes: '512x512',
            type: 'image/jpeg'
          }]
        });
        navigator.mediaSession.setActionHandler('play', () => {
          if (bgAudioRef.current) {
            bgAudioRef.current.play().catch(() => {});
          }
          if (playerMode === 'embed') {
            const iframe = document.getElementById('video-player');
            if (iframe && iframe.contentWindow) {
              try {
                iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
              } catch (e) {}
            }
            if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
              try {
                ytPlayerRef.current.playVideo();
              } catch (e) {}
            }
          } else if (playerMode === 'direct' && videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        });
        navigator.mediaSession.setActionHandler('pause', () => {
          if (bgAudioRef.current) {
            bgAudioRef.current.pause();
          }
          if (playerMode === 'embed') {
            const iframe = document.getElementById('video-player');
            if (iframe && iframe.contentWindow) {
              try {
                iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
              } catch (e) {}
            }
            if (ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
              try {
                ytPlayerRef.current.pauseVideo();
              } catch (e) {}
            }
          } else if (playerMode === 'direct' && videoRef.current) {
            videoRef.current.pause();
          }
        });
        if (hasPrev) {
          navigator.mediaSession.setActionHandler('previoustrack', () => onPrevVideo && onPrevVideo());
        } else {
          try {
            navigator.mediaSession.setActionHandler('previoustrack', null);
          } catch (e) {}
        }
        if (hasNext) {
          navigator.mediaSession.setActionHandler('nexttrack', () => onNextVideo && onNextVideo());
        } else {
          try {
            navigator.mediaSession.setActionHandler('nexttrack', null);
          } catch (e) {}
        }
      } catch (e) {
        console.warn('MediaSession setup notice:', e);
      }
    }
  }, [selectedVideo, videoId, playerMode, hasPrev, hasNext, onPrevVideo, onNextVideo]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if ('mediaSession' in navigator) {
          navigator.mediaSession.playbackState = 'playing';
        }
        if (bgAudioRef.current) {
          bgAudioRef.current.play().catch(() => {});
        }
        if (playerMode === 'embed') {
          const iframe = document.getElementById('video-player');
          if (iframe && iframe.contentWindow) {
            try {
              iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            } catch (e) {}
          }
          if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
            try {
              ytPlayerRef.current.playVideo();
            } catch (e) {}
          }
        } else if (playerMode === 'direct' && videoRef.current && !videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [playerMode]);

  const filterFormatGroups = useMemo(() => {
    if (formatFilter === 'all') return formatGroups;
    return formatGroups.map(g => {
      const label = (g.group || '').toLowerCase();
      if (formatFilter === 'video') {
        if (label.includes('video') || label.includes('best') || label.includes('raw') || label.includes('resolutions')) {
          return g;
        }
        return null;
      } else if (formatFilter === 'audio') {
        if (label.includes('audio')) {
          return g;
        }
        return null;
      }
      return g;
    }).filter(Boolean);
  }, [formatGroups, formatFilter]);

  const handleVideoError = useCallback(() => {
    triggerAutoSkip('HTML5 stream playback error');
  }, [triggerAutoSkip]);

  const handleVideoPlaying = useCallback(() => {
    setIsBuffering(false);
    consecutiveErrorsRef.current = 0;
    if (onStatusChange) onStatusChange({
      text: 'Streaming directly via HTML5 Player with Mobile Background Play.',
      color: '#00c853',
      loading: false
    });
  }, [onStatusChange]);

  if (!selectedVideo) return null;

  const processDownload = () => {
    const url = selectedVideo.url || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : '');
    if (!url) {
      onStatusChange({
        text: 'No video selected for download.',
        color: 'red',
        loading: false
      });
      return;
    }
    onStatusChange({
      text: `Preparing ${selectedFormatId.toUpperCase()} download... Your browser will save the file when it's ready.`,
      color: '#0066cc',
      loading: false
    });
    const downloadUrl = new URL(`${API_BASE}/api/download`, window.location.href);
    downloadUrl.searchParams.set('url', url);
    downloadUrl.searchParams.set('format', selectedFormatId);
    const link = document.createElement('a');
    link.href = downloadUrl.toString();
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return /*#__PURE__*/React.createElement("div", {
    id: "video-info",
    className: "video-info"
  }, /*#__PURE__*/React.createElement("audio", {
    ref: bgAudioRef,
    id: "bg-audio-keepalive",
    loop: true,
    playsInline: true,
    src: "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: sentinelRef,
    className: "player-sentinel",
    style: {
      position: 'relative',
      width: '100%'
    }
  }, isStickyPlayer && !dismissSticky && /*#__PURE__*/React.createElement("div", {
    className: "player-container-placeholder",
    style: {
      width: '100%',
      paddingTop: '56.25%',
      marginBottom: '1.4rem',
      borderRadius: '12px',
      background: '#0f172a'
    },
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: `player-container ${isStickyPlayer && !dismissSticky ? 'sticky-pip' : ''}`,
    id: "player-wrapper"
  }, isStickyPlayer && !dismissSticky && /*#__PURE__*/React.createElement("div", {
    className: "sticky-pip-overlay"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sticky-pip-title",
    title: selectedVideo.title
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play-circle",
    style: {
      color: '#00c853',
      marginRight: '6px'
    }
  }), selectedVideo.title), /*#__PURE__*/React.createElement("div", {
    className: "sticky-pip-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "sticky-pip-btn",
    title: "Expand back to main player",
    onClick: () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-expand-alt"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "sticky-pip-btn close",
    title: "Close Sticky MiniPlayer",
    onClick: () => setDismissSticky(true)
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })))), playerMode === 'embed' ? /*#__PURE__*/React.createElement("iframe", {
    key: videoId,
    id: "video-player",
    src: embedUrl,
    title: selectedVideo.title || "YouTube Video Player",
    allowFullScreen: true,
    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("video", {
    key: videoId,
    ref: videoRef,
    id: "html5-player",
    src: directStreamUrl || undefined,
    poster: selectedVideo.thumbnail || undefined,
    controls: true,
    autoPlay: true,
    playsInline: true,
    "x5-playsinline": "true",
    "webkit-playsinline": "true",
    preload: "auto",
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      background: '#000',
      borderRadius: '10px'
    },
    onPlay: () => setAutoplayBlocked(false),
    onWaiting: () => setIsBuffering(true),
    onStalled: () => setIsBuffering(true),
    onCanPlay: () => setIsBuffering(false),
    onError: directStreamUrl ? handleVideoError : undefined,
    onPlaying: handleVideoPlaying,
    onEnded: handleVideoEnded
  }), (isDirectLoading || isBuffering) && /*#__PURE__*/React.createElement("div", {
    className: "html5-overlay loading-overlay"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-spinner fa-spin html5-spinner"
  }), /*#__PURE__*/React.createElement("span", null, isDirectLoading ? "Loading HTML5 Stream..." : "Buffering stream...")), autoplayBlocked && !isDirectLoading && /*#__PURE__*/React.createElement("div", {
    className: "html5-overlay play-overlay",
    onClick: handleManualPlay
  }, /*#__PURE__*/React.createElement("div", {
    className: "play-overlay-circle"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play"
  })), /*#__PURE__*/React.createElement("span", null, "Click or Tap to Play Stream"))))), /*#__PURE__*/React.createElement("div", {
    className: "player-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "player-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    id: "player-mode-embed",
    className: `player-tab-btn ${playerMode === 'embed' ? 'active' : ''}`,
    onClick: () => setPlayerMode('embed')
  }, /*#__PURE__*/React.createElement("i", {
    className: "fab fa-youtube"
  }), " YouTube Player"), /*#__PURE__*/React.createElement("button", {
    id: "player-mode-direct",
    className: `player-tab-btn ${playerMode === 'direct' ? 'active' : ''}`,
    onClick: () => setPlayerMode('direct')
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play-circle"
  }), " Direct HTML5 Stream"), /*#__PURE__*/React.createElement("button", {
    id: "player-mode-mobile-bg",
    className: `player-tab-btn ${playerMode === 'direct' ? 'active' : ''}`,
    style: playerMode === 'direct' ? {
      background: '#16a34a',
      borderColor: '#16a34a',
      color: '#ffffff'
    } : {},
    onClick: () => {
      setPlayerMode('direct');
      onStatusChange && onStatusChange({
        text: 'Mobile Background Play ACTIVE: You can lock your screen or switch apps while listening!',
        color: '#16a34a',
        loading: false
      });
    },
    title: "Enable Mobile Background Audio & Lockscreen Playback"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-mobile-alt"
  }), " Mobile Background Play"), /*#__PURE__*/React.createElement("div", {
    className: "player-tab-btn continuous-btn active",
    style: {
      cursor: 'default'
    },
    title: "Countless Endless Video Fetch & Playback is ALWAYS ON"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-sync fa-spin",
    style: {
      color: '#00c853'
    }
  }), "Countless Endless Fetch: ALWAYS ON")), playerMode === 'direct' && /*#__PURE__*/React.createElement("div", {
    className: "html5-extra-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "html5-control-group"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "speed-select"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-tachometer-alt"
  }), " Speed:"), /*#__PURE__*/React.createElement("select", {
    id: "speed-select",
    className: "html5-select",
    value: playbackSpeed,
    onChange: e => handleSpeedChange(parseFloat(e.target.value))
  }, /*#__PURE__*/React.createElement("option", {
    value: 0.5
  }, "0.5x"), /*#__PURE__*/React.createElement("option", {
    value: 0.75
  }, "0.75x"), /*#__PURE__*/React.createElement("option", {
    value: 1.0
  }, "1.0x (Normal)"), /*#__PURE__*/React.createElement("option", {
    value: 1.25
  }, "1.25x"), /*#__PURE__*/React.createElement("option", {
    value: 1.5
  }, "1.5x"), /*#__PURE__*/React.createElement("option", {
    value: 2.0
  }, "2.0x"))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "html5-btn",
    onClick: handleTogglePiP,
    title: "Picture-in-Picture Mode"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-clone"
  }), " PiP"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "html5-btn",
    onClick: handleToggleFullscreen,
    title: "Toggle Fullscreen"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-expand"
  }), " Fullscreen"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "html5-btn",
    onClick: () => {
      if (videoRef.current) {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
      }
    },
    title: "Mute / Unmute"
  }, /*#__PURE__*/React.createElement("i", {
    className: `fas ${isMuted ? 'fa-volume-mute' : 'fa-volume-up'}`
  }), " ", isMuted ? 'Unmute' : 'Mute'), /*#__PURE__*/React.createElement("span", {
    className: "html5-shortcuts-info"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-keyboard"
  }), " Shortcuts: Space (Play/Pause), \u2190 \u2192 (Seek), F (Fullscreen), M (Mute)")), /*#__PURE__*/React.createElement("div", {
    className: "player-nav-btns"
  }, /*#__PURE__*/React.createElement("button", {
    className: "player-nav-btn",
    disabled: !hasPrev,
    onClick: onPrevVideo,
    title: "Previous Video"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-step-backward"
  }), " Prev"), totalCount > 0 && /*#__PURE__*/React.createElement("span", {
    className: "player-counter"
  }, currentIndex >= 0 ? `${currentIndex + 1} / ${totalCount}` : ''), /*#__PURE__*/React.createElement("button", {
    className: "player-nav-btn",
    disabled: !hasNext,
    onClick: onNextVideo,
    title: "Next Video"
  }, "Next ", /*#__PURE__*/React.createElement("i", {
    className: "fas fa-step-forward"
  }))), /*#__PURE__*/React.createElement("a", {
    id: "open-youtube-btn",
    href: watchUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "external-yt-btn"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-external-link-alt"
  }), " Watch on YouTube")), countdown !== null ? /*#__PURE__*/React.createElement("div", {
    className: "player-notice continuous-play-notice",
    style: {
      background: '#f0fdf4',
      borderColor: '#86efac',
      color: '#166534',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-forward fa-spin",
    style: {
      color: '#16a34a',
      marginRight: '8px'
    }
  }), /*#__PURE__*/React.createElement("strong", null, "Continuous Play:"), " Playing next related video in ", /*#__PURE__*/React.createElement("strong", null, countdown, "s"), ": ", /*#__PURE__*/React.createElement("em", null, nextVideo ? nextVideo.title : 'Loading next video...')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "add-playlist-btn",
    style: {
      background: '#16a34a',
      color: '#fff',
      borderColor: '#16a34a'
    },
    onClick: () => {
      clearCountdown();
      if (onAutoNext) onAutoNext();
    }
  }, "Play Now"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "add-playlist-btn",
    style: {
      background: '#cbd5e1',
      color: '#0f172a',
      borderColor: '#cbd5e1'
    },
    onClick: clearCountdown
  }, "Cancel"))) : nextVideo ? /*#__PURE__*/React.createElement("div", {
    className: "player-notice next-up-notice",
    style: {
      background: '#f0fdf4',
      borderColor: '#86efac',
      color: '#166534',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '1.4rem'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#16a34a',
      color: '#fff',
      fontSize: '0.75rem',
      fontWeight: 800,
      padding: '3px 8px',
      borderRadius: '6px',
      textTransform: 'uppercase',
      flexShrink: 0
    }
  }, "Up Next In Queue"), /*#__PURE__*/React.createElement("strong", {
    style: {
      flexShrink: 0
    }
  }, "Related:"), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, nextVideo.title)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "add-playlist-btn",
    style: {
      background: '#16a34a',
      color: '#fff',
      borderColor: '#16a34a',
      marginLeft: 'auto',
      flexShrink: 0
    },
    onClick: onNextVideo
  }, "Play Next ", /*#__PURE__*/React.createElement("i", {
    className: "fas fa-step-forward",
    style: {
      color: '#fff'
    }
  }))) : /*#__PURE__*/React.createElement("div", {
    className: "player-notice",
    id: "player-notice"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-info-circle"
  }), " Related videos are queued automatically. Next video will auto-play when this video finishes."), /*#__PURE__*/React.createElement("div", {
    className: "details",
    style: {
      minWidth: 0,
      maxWidth: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "video-title-bar",
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '12px',
      flexWrap: 'wrap',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    id: "video-title",
    style: {
      flex: '1 1 200px',
      margin: 0,
      minWidth: 0,
      wordBreak: 'break-word',
      overflowWrap: 'anywhere'
    }
  }, selectedVideo.title || 'Video Title'), /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    style: {
      flexShrink: 0,
      padding: '8px 14px',
      fontSize: '0.85rem'
    },
    onClick: () => onAddToPlaylist(selectedVideo)
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-plus"
  }), " Add to Playlist")), /*#__PURE__*/React.createElement("p", {
    id: "video-channel",
    className: "channel-name",
    style: {
      marginTop: '10px'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-user-circle"
  }), " ", /*#__PURE__*/React.createElement("span", null, selectedVideo.uploader || 'Channel Name')), /*#__PURE__*/React.createElement("p", {
    id: "video-duration"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-clock"
  }), " ", /*#__PURE__*/React.createElement("span", null, "Duration: ", selectedVideo.duration || 'N/A')), /*#__PURE__*/React.createElement("div", {
    className: "format-selection-container"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "format-select"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-sliders-h"
  }), " Choose Quality & Format:"), /*#__PURE__*/React.createElement("div", {
    className: "format-filter-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `format-tab ${formatFilter === 'all' ? 'active' : ''}`,
    onClick: () => setFormatFilter('all')
  }, "All Formats"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `format-tab ${formatFilter === 'video' ? 'active' : ''}`,
    onClick: () => setFormatFilter('video')
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-video"
  }), " Video Formats"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `format-tab ${formatFilter === 'audio' ? 'active' : ''}`,
    onClick: () => setFormatFilter('audio')
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-music"
  }), " Audio Formats")), /*#__PURE__*/React.createElement("div", {
    className: "format-controls"
  }, /*#__PURE__*/React.createElement("select", {
    id: "format-select",
    className: "format-dropdown",
    value: selectedFormatId,
    onChange: e => setSelectedFormatId(e.target.value)
  }, filterFormatGroups.map((g, idx) => /*#__PURE__*/React.createElement("optgroup", {
    key: idx,
    label: g.group
  }, (g.formats || []).map(f => /*#__PURE__*/React.createElement("option", {
    key: f.id,
    value: f.id
  }, f.label))))), /*#__PURE__*/React.createElement("button", {
    className: "opt-btn primary-download-btn",
    onClick: processDownload
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-download"
  }), " Download Video / Audio")))));
});
function VideoCard({
  video,
  onSelect,
  onAddToPlaylist
}) {
  const videoId = video.id || extractVideoId(video.url);
  const watchUrl = video.url || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : '#');
  const handleExternalClick = e => {
    e.stopPropagation();
  };
  const handlePlaylistClick = e => {
    e.stopPropagation();
    onAddToPlaylist(video);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "video-card",
    onClick: () => onSelect(video)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb-container"
  }, /*#__PURE__*/React.createElement("img", {
    src: video.thumbnail || '',
    alt: "thumbnail",
    loading: "lazy"
  }), video.duration && /*#__PURE__*/React.createElement("span", {
    className: "duration-badge"
  }, video.duration)), /*#__PURE__*/React.createElement("div", {
    className: "card-details"
  }, /*#__PURE__*/React.createElement("h4", {
    title: video.title
  }, video.title), /*#__PURE__*/React.createElement("p", {
    className: "uploader-name"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-user"
  }), " ", video.uploader || 'YouTube Channel'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto',
      paddingTop: '8px',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    onClick: handlePlaylistClick,
    title: "Add to Playlist"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-plus"
  }), " Playlist"), /*#__PURE__*/React.createElement("a", {
    href: watchUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: handleExternalClick,
    style: {
      fontSize: '0.78rem',
      fontWeight: 700,
      color: '#ffffff',
      backgroundColor: '#ff0000',
      padding: '4px 10px',
      borderRadius: '6px',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-external-link-alt"
  }), " Watch"))));
}
function SkeletonCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "video-card video-card-skeleton",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-thumb"
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-details"
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-line"
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-line short"
  })));
}
function VideoGrid({
  heading,
  videos,
  isLoading,
  onLoadMore,
  isLoadingMore,
  onSelectVideo,
  onAddToPlaylist
}) {
  const triggerRef = useRef(null);
  useEffect(() => {
    if (isLoadingMore || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        onLoadMore();
      }
    }, {
      rootMargin: '2000px 0px'
    });
    const node = triggerRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, [isLoadingMore, onLoadMore]);
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    className: "section-heading",
    id: "results-heading"
  }, /*#__PURE__*/React.createElement("h2", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-compass"
  }), " ", heading)), /*#__PURE__*/React.createElement("div", {
    id: "search-results",
    className: "search-results grid-view"
  }, isLoading ? Array.from({
    length: 8
  }).map((_, i) => /*#__PURE__*/React.createElement(SkeletonCard, {
    key: i
  })) : videos && videos.length > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, videos.map((video, idx) => /*#__PURE__*/React.createElement(VideoCard, {
    key: video.id ? `${video.id}-${idx}` : idx,
    video: video,
    onSelect: onSelectVideo,
    onAddToPlaylist: onAddToPlaylist
  })), isLoadingMore && Array.from({
    length: 4
  }).map((_, i) => /*#__PURE__*/React.createElement(SkeletonCard, {
    key: `more-skeleton-${i}`
  })), /*#__PURE__*/React.createElement("button", {
    ref: triggerRef,
    type: "button",
    className: "load-more-trigger",
    disabled: isLoadingMore,
    onClick: onLoadMore
  }, isLoadingMore ? /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-sync fa-spin",
    style: {
      marginRight: '8px'
    }
  }), " Fetching countlessly videos endlessly\u2026") : /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-infinity",
    style: {
      marginRight: '8px'
    }
  }), " Countless Endless Stream (Scroll for more)"))) : /*#__PURE__*/React.createElement("p", {
    className: "no-results"
  }, "No videos found matching your search.")));
}
function PlaylistsModal({
  playlists,
  onClose,
  onCreatePlaylist,
  onDeletePlaylist,
  onRemoveVideoFromPlaylist,
  onPlayPlaylist,
  onPlayVideo
}) {
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const handleCreate = e => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      onCreatePlaylist(newPlaylistName.trim());
      setNewPlaylistName('');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "install-modal-overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "playlist-modal",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "install-modal-close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })), /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-list-alt",
    style: {
      color: '#7c3aed'
    }
  }), " My Playlists"), /*#__PURE__*/React.createElement("form", {
    className: "playlist-create-form",
    onSubmit: handleCreate
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    className: "playlist-create-input",
    placeholder: "New playlist name...",
    value: newPlaylistName,
    onChange: e => setNewPlaylistName(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "playlist-header-btn"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-plus"
  }), " Create Playlist")), /*#__PURE__*/React.createElement("div", {
    className: "playlist-list"
  }, playlists.length === 0 ? /*#__PURE__*/React.createElement("p", {
    style: {
      color: '#64748b',
      textAlign: 'center',
      margin: '20px 0'
    }
  }, "No playlists created yet. Create one above!") : playlists.map(pl => /*#__PURE__*/React.createElement("div", {
    key: pl.id,
    className: "playlist-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "playlist-card-header"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "playlist-card-title"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-folder",
    style: {
      color: '#7c3aed'
    }
  }), " ", pl.name, /*#__PURE__*/React.createElement("span", {
    className: "playlist-badge",
    style: {
      marginLeft: '8px'
    }
  }, pl.videos ? pl.videos.length : 0, " videos")), /*#__PURE__*/React.createElement("div", {
    className: "playlist-card-actions"
  }, pl.videos && pl.videos.length > 0 && /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    style: {
      background: '#7c3aed',
      color: '#fff',
      borderColor: '#7c3aed'
    },
    onClick: () => {
      onPlayPlaylist(pl);
      onClose();
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play"
  }), " Play All"), /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    style: {
      color: '#dc2626',
      borderColor: '#fca5a5'
    },
    onClick: () => onDeletePlaylist(pl.id),
    title: "Delete Playlist"
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-trash"
  })))), pl.videos && pl.videos.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "playlist-items-preview"
  }, pl.videos.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.id || v.url,
    className: "playlist-item-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "playlist-item-title",
    title: v.title
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-video",
    style: {
      color: '#64748b',
      marginRight: '6px'
    }
  }), " ", v.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    onClick: () => {
      onPlayVideo(v, pl.videos);
      onClose();
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-play"
  }), " Play"), /*#__PURE__*/React.createElement("button", {
    className: "add-playlist-btn",
    style: {
      color: '#dc2626'
    },
    onClick: () => onRemoveVideoFromPlaylist(pl.id, v.id || v.url)
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })))))) : /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.85rem',
      color: '#94a3b8',
      margin: 0
    }
  }, "Playlist is empty. Add videos using \"+ Playlist\" on any video card."))))));
}
function AddToPlaylistModal({
  video,
  playlists,
  onClose,
  onSelectPlaylist,
  onCreatePlaylist
}) {
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const handleCreateAndAdd = e => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      const newPl = onCreatePlaylist(newPlaylistName.trim());
      if (newPl) {
        onSelectPlaylist(newPl.id, video);
      }
      onClose();
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "install-modal-overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "playlist-modal",
    style: {
      maxWidth: '440px'
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "install-modal-close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })), /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-folder-plus",
    style: {
      color: '#2563eb'
    }
  }), " Add to Playlist"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.9rem',
      color: '#64748b',
      marginBottom: '14px',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, /*#__PURE__*/React.createElement("strong", null, video.title)), /*#__PURE__*/React.createElement("div", {
    className: "playlist-list",
    style: {
      maxHeight: '40vh',
      marginBottom: '16px'
    }
  }, playlists.map(pl => {
    const inPlaylist = (pl.videos || []).some(v => (v.id || v.url) === (video.id || video.url));
    return /*#__PURE__*/React.createElement("div", {
      key: pl.id,
      className: "playlist-item-row",
      style: {
        cursor: 'pointer'
      },
      onClick: () => {
        onSelectPlaylist(pl.id, video);
        onClose();
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "playlist-item-title"
    }, /*#__PURE__*/React.createElement("i", {
      className: "fas fa-folder",
      style: {
        color: '#7c3aed',
        marginRight: '8px'
      }
    }), " ", pl.name), /*#__PURE__*/React.createElement("span", {
      className: "add-playlist-btn",
      style: {
        background: inPlaylist ? '#22c55e' : '#2563eb',
        color: '#fff',
        borderColor: 'transparent'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: inPlaylist ? "fas fa-check" : "fas fa-plus"
    }), " ", inPlaylist ? "Added" : "Add"));
  })), /*#__PURE__*/React.createElement("form", {
    className: "playlist-create-form",
    onSubmit: handleCreateAndAdd
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    className: "playlist-create-input",
    placeholder: "Create new playlist...",
    value: newPlaylistName,
    onChange: e => setNewPlaylistName(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "add-playlist-btn",
    style: {
      background: '#0f172a',
      color: '#fff',
      padding: '8px 14px'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-plus"
  }), " Create & Add"))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", null, /*#__PURE__*/React.createElement("p", null, "\xA9 2026 EuTube Downloader Developed by Eugene"));
}
function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('trending');
  const [headingText, setHeadingText] = useState('Trending Videos');
  const [status, setStatus] = useState({
    text: '',
    color: '#555',
    loading: false
  });
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Playlists state & persistence
  const [playlists, setPlaylists] = useState(() => {
    try {
      const saved = localStorage.getItem('eutube_playlists_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load playlists:', e);
    }
    return [{
      id: 'pl-fav',
      name: 'My Favorites',
      videos: []
    }];
  });
  useEffect(() => {
    try {
      localStorage.setItem('eutube_playlists_v1', JSON.stringify(playlists));
    } catch (e) {
      console.warn('Failed to save playlists:', e);
    }
  }, [playlists]);
  const [showPlaylistsModal, setShowPlaylistsModal] = useState(false);
  const [playlistVideoToAdd, setPlaylistVideoToAdd] = useState(null);

  // Countless Endless Fetch & Continuous Play (ALWAYS ON)
  const continuousPlay = true;

  // Playlist Operations
  const handleCreatePlaylist = name => {
    const newPl = {
      id: `pl-${Date.now()}`,
      name,
      videos: []
    };
    setPlaylists(prev => [...prev, newPl]);
    return newPl;
  };
  const handleDeletePlaylist = playlistId => {
    setPlaylists(prev => prev.filter(p => p.id !== playlistId));
  };
  const handleAddVideoToPlaylist = (playlistId, video) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId) {
        const exists = (p.videos || []).some(v => (v.id || v.url) === (video.id || video.url));
        if (exists) return p;
        return {
          ...p,
          videos: [...(p.videos || []), video]
        };
      }
      return p;
    }));
    setStatus({
      text: `Added "${video.title}" to playlist!`,
      color: '#00c853',
      loading: false
    });
  };
  const handleRemoveVideoFromPlaylist = (playlistId, videoIdOrUrl) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId) {
        return {
          ...p,
          videos: p.videos.filter(v => (v.id || v.url) !== videoIdOrUrl)
        };
      }
      return p;
    }));
  };
  const handlePlayPlaylist = playlist => {
    if (playlist.videos && playlist.videos.length > 0) {
      setVideos(playlist.videos);
      setSelectedVideo(playlist.videos[0]);
      setHeadingText(`Playlist: ${playlist.name}`);
      setStatus({
        text: `Playing playlist "${playlist.name}" (${playlist.videos.length} videos)`,
        color: '#7c3aed',
        loading: false
      });
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };
  const handlePlayVideoFromPlaylist = (video, playlistVideos) => {
    setVideos(playlistVideos);
    setSelectedVideo(video);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Continuous Endless Fetch State & Refs
  const continuationRef = useRef(null);
  const listingTypeRef = useRef('category');
  const listingValueRef = useRef('trending');
  const isFetchingRef = useRef(false);
  const currentCategoryIdxRef = useRef(0);
  const seenVideoIds = useRef(new Set());
  const updateStatus = useCallback(st => {
    setStatus(st);
  }, []);
  const filterNewVideos = useCallback(newVideos => {
    return newVideos.filter(v => {
      const vId = v.id || extractVideoId(v.url);
      if (!vId) return true;
      if (seenVideoIds.current.has(vId)) return false;
      seenVideoIds.current.add(vId);
      return true;
    });
  }, []);

  // Endless Continuous Next Batch Fetcher
  const fetchNextBatch = useCallback(async () => {
    if (isFetchingRef.current) return [];
    isFetchingRef.current = true;
    setIsLoadingMore(true);
    try {
      let accumulatedVideos = [];
      let attempts = 0;
      while (accumulatedVideos.length < 12 && attempts < 4) {
        attempts++;
        let endpoint = '/api/trending';
        let params = {};
        const curCont = continuationRef.current;
        const curType = listingTypeRef.current;
        const curVal = listingValueRef.current;
        if (curType === 'search') {
          endpoint = '/api/info';
          if (curCont) {
            params = {
              url: curVal,
              continuation: curCont
            };
          } else {
            currentCategoryIdxRef.current = (currentCategoryIdxRef.current + 1) % CATEGORIES.length;
            const nextCat = CATEGORIES[currentCategoryIdxRef.current];
            listingTypeRef.current = 'category';
            listingValueRef.current = nextCat.id;
            setActiveCategory(nextCat.id);
            setHeadingText(`${nextCat.name} Videos & Endless Mix`);
            endpoint = '/api/trending';
            params = {
              category: nextCat.id
            };
          }
        } else {
          if (curCont) {
            params = {
              category: curVal,
              continuation: curCont
            };
          } else {
            currentCategoryIdxRef.current = (currentCategoryIdxRef.current + 1) % CATEGORIES.length;
            const nextCat = CATEGORIES[currentCategoryIdxRef.current];
            listingValueRef.current = nextCat.id;
            setActiveCategory(nextCat.id);
            setHeadingText(`${nextCat.name} Videos & Endless Mix`);
            endpoint = '/api/trending';
            params = {
              category: nextCat.id
            };
          }
        }
        const data = await fetchApi(endpoint, params);
        continuationRef.current = data.continuation || null;
        const freshVideos = filterNewVideos(data.results || []);
        if (freshVideos.length > 0) {
          accumulatedVideos.push(...freshVideos);
        }
      }
      if (accumulatedVideos.length > 0) {
        setVideos(prev => [...prev, ...accumulatedVideos]);
      }
      return accumulatedVideos;
    } catch (err) {
      console.warn('Countless auto-fetch error:', err);
      return [];
    } finally {
      setIsLoadingMore(false);
      isFetchingRef.current = false;
    }
  }, [filterNewVideos]);

  // Load Category Videos
  const loadCategoryVideos = useCallback(async (catId, catName) => {
    setActiveCategory(catId);
    setHeadingText(`${catName} Videos`);
    setIsLoading(true);
    setStatus({
      text: 'Fetching videos from YouTube...',
      color: '#555',
      loading: true
    });
    setSelectedVideo(null);
    listingTypeRef.current = 'category';
    listingValueRef.current = catId;
    seenVideoIds.current.clear();
    const idx = CATEGORIES.findIndex(c => c.id === catId);
    if (idx !== -1) currentCategoryIdxRef.current = idx;
    try {
      const data = await fetchApi('/api/trending', {
        category: catId
      });
      const newVideos = filterNewVideos(data.results || []);
      setVideos(newVideos);
      if (newVideos.length > 0) {
        setSelectedVideo(newVideos[0]);
      }
      continuationRef.current = data.continuation || null;
      setIsLoading(false);
      setStatus({
        text: '',
        color: '#00c853',
        loading: false
      });
    } catch (err) {
      setIsLoading(false);
      setVideos([]);
      setStatus({
        text: getApiErrorMessage(err),
        color: 'red',
        loading: false
      });
    }
  }, [filterNewVideos]);

  // Load Fresh Homepage Feed (Randomized multi-batch for many new videos every time)
  const loadHomeFeed = useCallback(async () => {
    setActiveCategory('trending');
    setHeadingText('Home - Fresh New Videos');
    setIsLoading(true);
    setStatus({
      text: 'Loading fresh homepage videos...',
      color: '#555',
      loading: true
    });
    setSelectedVideo(null);
    listingTypeRef.current = 'category';
    listingValueRef.current = 'trending';
    seenVideoIds.current.clear();
    continuationRef.current = null;
    const randomStartIdx = Math.floor(Math.random() * CATEGORIES.length);
    currentCategoryIdxRef.current = randomStartIdx;
    const initialCat = CATEGORIES[randomStartIdx];
    try {
      const primaryData = await fetchApi('/api/trending', {
        category: initialCat.id
      });
      let combined = filterNewVideos(primaryData.results || []);
      continuationRef.current = primaryData.continuation || null;
      const nextCatIdx = (randomStartIdx + 1) % CATEGORIES.length;
      try {
        const secondaryData = await fetchApi('/api/trending', {
          category: CATEGORIES[nextCatIdx].id
        });
        const secondaryVideos = filterNewVideos(secondaryData.results || []);
        combined = [...combined, ...secondaryVideos];
        if (!continuationRef.current && secondaryData.continuation) {
          continuationRef.current = secondaryData.continuation;
        }
      } catch (e) {
        // Secondary fallback ignored
      }
      setVideos(combined);
      if (combined.length > 0) {
        setSelectedVideo(combined[0]);
      }
      setIsLoading(false);
      setStatus({
        text: '',
        color: '#00c853',
        loading: false
      });
    } catch (err) {
      setIsLoading(false);
      setVideos([]);
      setStatus({
        text: getApiErrorMessage(err),
        color: 'red',
        loading: false
      });
    }
  }, [filterNewVideos]);

  // Navigation Index
  const currentVideoIndex = useMemo(() => {
    if (!selectedVideo || !videos || videos.length === 0) return -1;
    const selId = selectedVideo.id || extractVideoId(selectedVideo.url);
    return videos.findIndex(v => (v.id || extractVideoId(v.url)) === selId);
  }, [selectedVideo, videos]);
  const hasPrev = currentVideoIndex > 0;
  const hasNext = currentVideoIndex >= 0 && currentVideoIndex < videos.length - 1;
  const nextVideo = useMemo(() => {
    if (!videos || videos.length === 0 || currentVideoIndex < 0) return null;
    if (hasNext) return videos[currentVideoIndex + 1];
    return videos[0] || null;
  }, [videos, currentVideoIndex, hasNext]);
  const handlePrevVideo = () => {
    if (hasPrev) {
      const prevVid = videos[currentVideoIndex - 1];
      setSelectedVideo(prevVid);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };
  const handleNextVideo = () => {
    if (hasNext) {
      const nextVid = videos[currentVideoIndex + 1];
      setSelectedVideo(nextVid);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };
  const handleAutoNext = useCallback(async () => {
    if (hasNext) {
      const nextVid = videos[currentVideoIndex + 1];
      setSelectedVideo(nextVid);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else if (videos && videos.length > 0) {
      setStatus({
        text: 'Continuous Play: Fetching next video...',
        color: '#00c853',
        loading: true
      });
      await fetchNextBatch();
      setVideos(prevVideos => {
        if (currentVideoIndex >= 0 && currentVideoIndex + 1 < prevVideos.length) {
          const nextVid = prevVideos[currentVideoIndex + 1];
          setSelectedVideo(nextVid);
        } else if (prevVideos.length > 0) {
          setSelectedVideo(prevVideos[0]);
        }
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return prevVideos;
      });
    }
  }, [hasNext, videos, currentVideoIndex, fetchNextBatch]);

  // Countless Endless Auto-Fetcher (ALWAYS ON)
  useEffect(() => {
    let interval = null;
    const autoFetchCheck = () => {
      if (videos && videos.length > 0 && videos.length < 35 && !isLoading && !isLoadingMore && !isFetchingRef.current) {
        fetchNextBatch();
      }
    };
    interval = setInterval(autoFetchCheck, 3000);
    autoFetchCheck();
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [videos, isLoading, isLoadingMore, fetchNextBatch]);
  const handleGoHome = useCallback(() => {
    setSearchQuery('');
    loadHomeFeed();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [loadHomeFeed]);

  // Initial Fetch when website opens (Always opens to Home Screen)
  useEffect(() => {
    handleGoHome();
  }, [handleGoHome]);

  // Perform Search & Load Related Videos
  const handleSearch = async queryOverride => {
    const query = (typeof queryOverride === 'string' ? queryOverride : searchQuery).trim();
    if (!query) {
      setStatus({
        text: 'Please paste a link or type a search query',
        color: 'red',
        loading: false
      });
      return;
    }
    setStatus({
      text: 'Searching YouTube & fetching related videos...',
      color: '#555',
      loading: true
    });
    setSelectedVideo(null);
    setIsLoading(true);
    listingTypeRef.current = 'search';
    listingValueRef.current = query;
    seenVideoIds.current.clear();
    try {
      const data = await fetchApi('/api/info', {
        url: query
      });
      if (data.is_search) {
        const newVideos = filterNewVideos(data.results || []);
        setVideos(newVideos);
        if (newVideos.length > 0) {
          setSelectedVideo(newVideos[0]);
        }
        continuationRef.current = data.continuation || null;
        setHeadingText(`Search & Related Videos for "${query}"`);
        setIsLoading(false);
        setStatus({
          text: '',
          color: '#00c853',
          loading: false
        });
      } else {
        const targetVideo = {
          id: data.id,
          title: data.title,
          duration: data.duration,
          thumbnail: data.thumbnail,
          url: data.url,
          uploader: data.uploader
        };
        setSelectedVideo(targetVideo);
        const relatedList = data.related && data.related.length > 0 ? data.related : [targetVideo];
        const filtered = filterNewVideos(relatedList);
        setVideos(filtered);
        continuationRef.current = data.continuation || null;
        listingValueRef.current = data.title || query;
        setHeadingText(`Related Videos for "${data.title || query}"`);
        setIsLoading(false);
        setStatus({
          text: '',
          color: '#00c853',
          loading: false
        });
      }
    } catch (err) {
      setIsLoading(false);
      setVideos([]);
      setStatus({
        text: getApiErrorMessage(err),
        color: 'red',
        loading: false
      });
    }
  };
  const handleSelectVideo = async video => {
    setSelectedVideo(video);
    setStatus({
      text: `Playing "${video.title}" & queuing related videos...`,
      color: '#00c853',
      loading: false
    });
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    if (video.title) {
      try {
        const data = await fetchApi('/api/info', {
          url: video.title
        });
        const rawList = data.is_search ? data.results || [] : data.related || [];
        const currentId = video.id || extractVideoId(video.url);
        const freshRelated = filterNewVideos(rawList).filter(v => (v.id || extractVideoId(v.url)) !== currentId);
        if (freshRelated.length > 0) {
          setVideos(prev => {
            const currIdx = prev.findIndex(v => (v.id || extractVideoId(v.url)) === currentId);
            if (currIdx !== -1) {
              const before = prev.slice(0, currIdx + 1);
              const after = prev.slice(currIdx + 1);
              const existingIds = new Set([...before, ...after].map(v => v.id || extractVideoId(v.url)));
              const uniqueRelated = freshRelated.filter(v => !existingIds.has(v.id || extractVideoId(v.url)));
              return [...before, ...uniqueRelated, ...after];
            } else {
              return [video, ...freshRelated];
            }
          });
          if (data.continuation) {
            continuationRef.current = data.continuation;
          }
          setHeadingText(`Related Videos Queue for "${video.title}"`);
        }
      } catch (e) {
        // Background update fallback
      }
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("style", {
    dangerouslySetInnerHTML: {
      __html: APP_STYLES
    }
  }), window.location.protocol === 'file:' && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      marginBottom: '1rem',
      padding: '12px 16px',
      border: '1px solid #f59e0b',
      borderRadius: '10px',
      background: '#fffbeb',
      color: '#92400e'
    }
  }, "YouTube blocks embedded playback when this page is opened as a local file. Run ", /*#__PURE__*/React.createElement("strong", null, "start_server.cmd"), ", then open ", /*#__PURE__*/React.createElement("a", {
    href: "http://localhost:5000"
  }, "http://localhost:5000"), "."), /*#__PURE__*/React.createElement(Header, {
    playlistsCount: playlists.length,
    onOpenPlaylists: () => setShowPlaylistsModal(true),
    onGoHome: handleGoHome
  }), /*#__PURE__*/React.createElement(SearchBox, {
    query: searchQuery,
    setQuery: setSearchQuery,
    onSearch: handleSearch,
    onGoHome: handleGoHome
  }), /*#__PURE__*/React.createElement(CategoryTags, {
    activeCategory: activeCategory,
    onSelectCategory: cat => loadCategoryVideos(cat.id, cat.name)
  }), /*#__PURE__*/React.createElement(StatusMessage, {
    status: status
  }), selectedVideo && !browserSupportsVideo && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      marginBottom: '1rem',
      padding: '12px 16px',
      border: '1px solid #f59e0b',
      borderRadius: '10px',
      background: '#fffbeb',
      color: '#92400e'
    }
  }, "This browser reports no support for common YouTube video codecs (H.264/AVC, VP9, or AV1). Videos cannot play here until media codec support is enabled or you open EuTube in a browser that supports them."), /*#__PURE__*/React.createElement(VideoPlayerSection, {
    selectedVideo: selectedVideo,
    onStatusChange: updateStatus,
    onPrevVideo: handlePrevVideo,
    onNextVideo: handleNextVideo,
    hasPrev: hasPrev,
    hasNext: hasNext,
    currentIndex: currentVideoIndex,
    totalCount: videos ? videos.length : 0,
    onAddToPlaylist: vid => setPlaylistVideoToAdd(vid),
    continuousPlay: continuousPlay,
    nextVideo: nextVideo,
    onAutoNext: handleAutoNext
  }), /*#__PURE__*/React.createElement(VideoGrid, {
    heading: headingText,
    videos: videos,
    isLoading: isLoading,
    onLoadMore: fetchNextBatch,
    isLoadingMore: isLoadingMore,
    onSelectVideo: handleSelectVideo,
    onAddToPlaylist: vid => setPlaylistVideoToAdd(vid)
  }), /*#__PURE__*/React.createElement(Footer, null), showPlaylistsModal && /*#__PURE__*/React.createElement(PlaylistsModal, {
    playlists: playlists,
    onClose: () => setShowPlaylistsModal(false),
    onCreatePlaylist: handleCreatePlaylist,
    onDeletePlaylist: handleDeletePlaylist,
    onRemoveVideoFromPlaylist: handleRemoveVideoFromPlaylist,
    onPlayPlaylist: handlePlayPlaylist,
    onPlayVideo: handlePlayVideoFromPlaylist
  }), playlistVideoToAdd && /*#__PURE__*/React.createElement(AddToPlaylistModal, {
    video: playlistVideoToAdd,
    playlists: playlists,
    onClose: () => setPlaylistVideoToAdd(null),
    onSelectPlaylist: handleAddVideoToPlaylist,
    onCreatePlaylist: handleCreatePlaylist
  }));
}
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('EuTube Application Render Error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return /*#__PURE__*/React.createElement('div', {
        style: {
          fontFamily: 'Inter, sans-serif',
          padding: '40px 24px',
          textAlign: 'center',
          maxWidth: '620px',
          margin: '50px auto',
          background: '#ffffff',
          border: '1px solid #ffcdd2',
          borderLeft: '6px solid #dc2626',
          borderRadius: '16px',
          boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
          color: '#0f172a'
        }
      },
        /*#__PURE__*/React.createElement('h2', { style: { color: '#dc2626', margin: 0, fontSize: '1.45rem', fontWeight: 800 } }, '⚠️ Application Render Notice'),
        /*#__PURE__*/React.createElement('p', { style: { fontSize: '0.98rem', lineHeight: '1.6', color: '#334155', margin: '14px 0 20px' } },
          'An issue occurred while rendering the EuTube interface: ' + (this.state.error?.message || String(this.state.error))
        ),
        /*#__PURE__*/React.createElement('button', {
          onClick: () => window.location.reload(),
          style: {
            padding: '10px 22px',
            background: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.95rem'
          }
        }, 'Reload EuTube')
      );
    }
    return this.props.children;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render( /*#__PURE__*/React.createElement(ErrorBoundary, null, /*#__PURE__*/React.createElement(App, null)));