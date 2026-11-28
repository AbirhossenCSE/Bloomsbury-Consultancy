# Bloomsbury Consultancy Headless — Local Workspace & Backup Setup

- **Site Name:** Bloomsbury Consultancy Headless
- **Site ID:** `8158036e-7ca5-4e9f-b13c-14952cc32c20`
- **App ID / Client ID:** `ef761637-487d-4bc7-b430-b337520bfa81`
- **Live URL:** https://www.bloomsburyconsultancy.com/
- **Dashboard:** https://manage.wix.com/dashboard/8158036e-7ca5-4e9f-b13c-14952cc32c20
- **Backed-up Wix Code Store Revision:** `b17642bfc6d589e5080324c1fe1e6ef3f626bca0`

## Folder Structure

```text
d:\Headless\bloomsburyconsultancy\
├── backup\
│   ├── original-release-b17642bf.zip   # Untouched original archive from Wix
│   ├── original-code\                  # Untouched extracted original code (do not edit)
│   ├── snapshots\                      # Optional manual backups you create before big edits
│   ├── pre-restore\                    # Automatic safety copies created before any restore
│   └── MANIFEST.json                   # Site & revision metadata
├── workspace\                          # YOUR WORKING DIRECTORY (edit & test here)
│   ├── .env.local                      # Local build env (ignored by git)
│   ├── wix.config.json                 # Site & App IDs
│   ├── BRAND_GUIDELINES.md             # Brand identity, colors & typography
│   ├── src\                            # Astro pages, components, content, Wix integration
│   └── public\                         # Static assets
├── AGENTS.md                           # Workspace instructions & brand memory
├── create-backup.cmd                   # Save a new dated snapshot from workspace\ (double-click / CMD / PowerShell)
├── create-backup.ps1                   # Underlying PowerShell script for create-backup.cmd
├── restore-from-backup.cmd             # Restore workspace\ from original-code\ or a snapshot
├── restore-from-backup.ps1             # Underlying PowerShell script for restore-from-backup.cmd
└── README.md                           # This guide
```

## Working Safely

1. **Always edit inside `workspace\`** — never edit files inside `backup\original-code\`.
2. **Preview & Build locally** inside `workspace\`:
   ```powershell
   cd d:\Headless\bloomsburyconsultancy\workspace
   npm.cmd run dev:local     # Instant local Astro dev server (http://localhost:4321)
   npm.cmd run build         # Production build (wix build)
   ```
   *(If PowerShell allows `.ps1` scripts or you use Command Prompt, `npm run ...` works directly too.)*
3. **Publish / Release to Wix** inside `workspace\`:
   First log in once to Wix CLI (`.\node_modules\.bin\wix.cmd login`), then:
   ```powershell
   npm.cmd run dev           # Wix CLI dev server (with live Wix CLI auth)
   npm.cmd run preview       # Create a Wix preview deployment
   npm.cmd run release       # Build & publish live to https://www.bloomsburyconsultancy.com/
   ```
   *(Or ask Antigravity to build and release `workspace\` directly using the connected Wix MCP.)*
4. **Create a checkpoint before major changes:**
   ```powershell
   cd d:\Headless\bloomsburyconsultancy
   .\create-backup.cmd -Label "before-change"
   ```
   Or commit your changes in Git from the repository root:
   ```powershell
   cd d:\Headless\bloomsburyconsultancy
   git add -A
   git commit -m "Describe your change"
   git push
   ```

## Restoring from Backup

### Option A: One-command restore script (recommended)
Restores `workspace\` to the original downloaded site while keeping `node_modules` and `.env.local` intact, and first saves your current files into `backup\pre-restore\`:
```powershell
cd d:\Headless\bloomsburyconsultancy
.\restore-from-backup.cmd
```
To restore from a specific saved snapshot instead:
```powershell
.\restore-from-backup.cmd -Snapshot snapshot-YYYYMMDD-HHmmss
```

### Option B: Git rollback (`workspace\`)
If you only want to discard uncommitted edits in `workspace\` or reset to a tagged state:
```powershell
cd d:\Headless\bloomsburyconsultancy
git status
git checkout -- workspace/
```

> **Note:** Restoring locally updates `workspace\` on your machine. If broken changes were already published live to Wix, rebuild (`npm.cmd run build`) and release the restored `workspace\` back to Wix to revert the live site as well.
