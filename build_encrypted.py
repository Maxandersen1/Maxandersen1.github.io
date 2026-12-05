"""Krypterar cv-source.html till en lösenordsskyddad index.html med AES-256-GCM."""

import argparse
import base64
import getpass
import os
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITERATIONS = 310_000

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Max Andersen Frisk — CV &amp; Portfolio</title>
  <meta name="description" content="Password-protected CV and portfolio for Max Andersen Frisk.">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <style>
    *, *::before, *::after {{
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }}
    :root {{
      --bg-page: #fafaf9;
      --bg-surface: #ffffff;
      --bg-subtle: #f4f4f5;
      --text-main: #18181b;
      --text-secondary: #52525b;
      --text-muted: #71717a;
      --border-color: #e4e4e7;
      --border-dark: #d4d4d8;
      --accent: #005596;
      --accent-hover: #003e6e;
      --error: #b91c1c;
    }}
    [data-theme="dark"] {{
      --bg-page: #0f1115;
      --bg-surface: #16181d;
      --bg-subtle: #1e2127;
      --text-main: #f4f4f5;
      --text-secondary: #a1a1aa;
      --text-muted: #71717a;
      --border-color: #262930;
      --border-dark: #3a3f4a;
      --accent: #38bdf8;
      --accent-hover: #7dd3fc;
      --error: #f87171;
    }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }}
    .gate {{
      width: 100%;
      max-width: 380px;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 32px 28px;
    }}
    .gate-label {{
      display: block;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 6px;
    }}
    h1 {{
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text-main);
      margin-bottom: 6px;
    }}
    .subtitle {{
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 22px;
    }}
    label {{
      display: block;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 6px;
    }}
    .input-row {{
      position: relative;
      margin-bottom: 12px;
    }}
    input[type="password"],
    input[type="text"] {{
      width: 100%;
      padding: 10px 56px 10px 12px;
      font-size: 15px;
      font-family: inherit;
      border: 1px solid var(--border-dark);
      border-radius: 6px;
      background: var(--bg-page);
      color: var(--text-main);
      outline: none;
      transition: border-color 150ms ease;
    }}
    input:focus {{
      border-color: var(--accent);
    }}
    .toggle-pw {{
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      font-family: inherit;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-muted);
      cursor: pointer;
      padding: 4px;
    }}
    .toggle-pw:hover {{
      color: var(--text-main);
    }}
    .submit-btn {{
      width: 100%;
      padding: 10px 16px;
      font-size: 14px;
      font-weight: 600;
      font-family: inherit;
      color: #ffffff;
      background: var(--accent);
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 150ms ease, opacity 150ms ease;
    }}
    [data-theme="dark"] .submit-btn {{
      color: #0f1115;
    }}
    .submit-btn:hover {{
      background: var(--accent-hover);
    }}
    .submit-btn:disabled {{
      opacity: 0.6;
      cursor: not-allowed;
    }}
    .error-msg {{
      display: none;
      margin-top: 10px;
      color: var(--error);
      font-size: 13px;
    }}
    .error-msg.visible {{
      display: block;
    }}
  </style>
  <script>
    if (localStorage.getItem("theme") === "dark") {{
      document.documentElement.setAttribute("data-theme", "dark");
    }}
  </script>
</head>
<body>
  <main class="gate">
    <span class="gate-label" id="gate-label">CV &amp; Portfolio</span>
    <h1>Max Andersen Frisk</h1>
    <p class="subtitle" id="gate-subtitle">Enter the access code to open the site.</p>

    <form id="unlock-form" autocomplete="off">
      <label for="pw-input" id="gate-pw-label">Code</label>
      <div class="input-row">
        <input id="pw-input" type="password" required autofocus>
        <button type="button" id="toggle-pw" class="toggle-pw">Show</button>
      </div>
      <button type="submit" id="submit-btn" class="submit-btn">Open</button>
      <p id="error-msg" class="error-msg" role="alert">Incorrect code. Please try again.</p>
    </form>
  </main>

  <script>
    (function () {{
      const SALT_B64 = "{salt_b64}";
      const IV_B64 = "{iv_b64}";
      const CIPHER_B64 = "{cipher_b64}";
      const ITERATIONS = {iterations};

      const isSv = localStorage.getItem("lang") === "sv";
      const ui = isSv
        ? {{
            label: "CV & Portfölj",
            subtitle: "Ange koden du fått för att öppna sidan.",
            pwLabel: "Kod",
            show: "Visa",
            hide: "Dölj",
            open: "Öppna",
            opening: "Öppnar...",
            error: "Fel kod. Försök igen.",
            title: "Max Andersen Frisk — CV & Portfölj"
          }}
        : {{
            label: "CV & Portfolio",
            subtitle: "Enter the access code to open the site.",
            pwLabel: "Code",
            show: "Show",
            hide: "Hide",
            open: "Open",
            opening: "Opening...",
            error: "Incorrect code. Please try again.",
            title: "Max Andersen Frisk — CV & Portfolio"
          }};

      if (isSv) {{
        document.documentElement.lang = "sv";
        document.title = ui.title;
        document.getElementById("gate-label").textContent = ui.label;
        document.getElementById("gate-subtitle").textContent = ui.subtitle;
        document.getElementById("gate-pw-label").textContent = ui.pwLabel;
        document.getElementById("toggle-pw").textContent = ui.show;
        document.getElementById("submit-btn").textContent = ui.open;
        document.getElementById("error-msg").textContent = ui.error;
      }}

      function b64ToBytes(b64) {{
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {{
          bytes[i] = bin.charCodeAt(i);
        }}
        return bytes;
      }}

      const form = document.getElementById("unlock-form");
      const pwInput = document.getElementById("pw-input");
      const toggleBtn = document.getElementById("toggle-pw");
      const submitBtn = document.getElementById("submit-btn");
      const errorMsg = document.getElementById("error-msg");

      toggleBtn.addEventListener("click", () => {{
        const isPw = pwInput.type === "password";
        pwInput.type = isPw ? "text" : "password";
        toggleBtn.textContent = isPw ? ui.hide : ui.show;
      }});

      async function unlockWithPassword(password, fromHash) {{
        errorMsg.classList.remove("visible");
        submitBtn.disabled = true;
        submitBtn.textContent = ui.opening;

        try {{
          const enc = new TextEncoder();
          const keyMaterial = await window.crypto.subtle.importKey(
            "raw",
            enc.encode(password),
            "PBKDF2",
            false,
            ["deriveKey"]
          );

          const key = await window.crypto.subtle.deriveKey(
            {{
              name: "PBKDF2",
              salt: b64ToBytes(SALT_B64),
              iterations: ITERATIONS,
              hash: "SHA-256"
            }},
            keyMaterial,
            {{ name: "AES-GCM", length: 256 }},
            false,
            ["decrypt"]
          );

          const decryptedBuffer = await window.crypto.subtle.decrypt(
            {{ name: "AES-GCM", iv: b64ToBytes(IV_B64) }},
            key,
            b64ToBytes(CIPHER_B64)
          );

          if (window.location.hash) {{
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }}

          const html = new TextDecoder().decode(decryptedBuffer);
          document.open();
          document.write(html);
          document.close();
        }} catch (_err) {{
          submitBtn.disabled = false;
          submitBtn.textContent = ui.open;
          if (!fromHash) {{
            errorMsg.classList.add("visible");
            pwInput.select();
          }}
        }}
      }}

      form.addEventListener("submit", (e) => {{
        e.preventDefault();
        unlockWithPassword(pwInput.value, false);
      }});

      if (window.location.hash && window.location.hash.length > 1) {{
        const rawHash = decodeURIComponent(window.location.hash.slice(1));
        const hashPw = rawHash.startsWith("kod=") ? rawHash.slice(4) : rawHash;
        if (hashPw) {{
          unlockWithPassword(hashPw, true);
        }}
      }}
    }})();
  </script>
</body>
</html>
"""


def encrypt_cv(source_path: Path, output_path: Path, password: str) -> None:
    """Krypterar källfilen med PBKDF2-HMAC-SHA256 och AES-256-GCM."""
    plaintext = source_path.read_text(encoding="utf-8").encode("utf-8")
    salt = os.urandom(16)
    iv = os.urandom(12)

    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=ITERATIONS,
    )
    key = kdf.derive(password.encode("utf-8"))
    ciphertext = AESGCM(key).encrypt(iv, plaintext, None)

    rendered = HTML_TEMPLATE.format(
        salt_b64=base64.b64encode(salt).decode("ascii"),
        iv_b64=base64.b64encode(iv).decode("ascii"),
        cipher_b64=base64.b64encode(ciphertext).decode("ascii"),
        iterations=ITERATIONS,
    )
    output_path.write_text(rendered, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Kryptera cv-source.html till index.html")
    parser.add_argument("--password", help="Lösenord för att kryptera CV:t")
    args = parser.parse_args()

    password = args.password or getpass.getpass("Ange lösenord för kryptering: ")
    if not password:
        raise SystemExit("Lösenordet kan inte vara tomt.")

    root = Path(__file__).resolve().parent
    source_path = root / "cv-source.html"
    output_path = root / "index.html"

    if not source_path.exists():
        raise SystemExit(f"Hittar inte {source_path}")

    encrypt_cv(source_path, output_path, password)
    print(f"Krypterade {source_path.name} -> {output_path.name}")


if __name__ == "__main__":
    main()
