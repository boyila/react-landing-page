# 🚀 Automation Guide - Build Websites SUPER FAST!

Don't want to type commands every time? Use these automated scripts and shortcuts!

---

## Option 1: Windows Batch File (EASIEST)

### Step 1: Create a Shortcut File

1. Open **Notepad** on your Windows
2. Copy and paste this code:

```batch
@echo off
echo ========================================
echo   Rovo Dev Quick Start
echo ========================================
echo.
echo This will:
echo 1. Create a project folder
echo 2. Open PowerShell with required directory
echo 3. Give you the next commands to run
echo.

set /p projectname="Enter project name (e.g., my-website): "

if "%projectname%"==" " (
    echo Project name cannot be empty!
    exit /b 1
)

echo Creating folder at C:\projects\%projectname%...
mkdir C:\projects\%projectname%

echo.
echo ========================================
echo Opening PowerShell in project directory...
echo ========================================
echo.
echo IMPORTANT: Run these commands in PowerShell when it opens:
echo.
echo 1. Install ACLI (first time only):
echo    Invoke-WebRequest -Uri https://acli.atlassian.com/windows/latest/acli_windows_amd64/acli.exe -OutFile acli.exe
echo.
echo 2. Login to Rovo Dev:
echo    C:\WINDOWS\system32\acli.exe rovodev auth login
echo    (Enter your Atlassian email and API token)
echo.
echo 3. Start Rovo Dev:
echo    C:\WINDOWS\system32\acli.exe rovodev run
echo.
echo 4. Tell Rovo Dev what you want:
echo    Create me a [describe your website]
echo.
echo Press any key to open PowerShell...
pause

cd /d C:\projects\%projectname%
start powershell.exe

exit
```

3. Save this file as **`quick-start.bat`** on your Desktop
4. **Double-click the file** whenever you want to start a new project!

---

## Option 2: PowerShell Script (For Advanced Users)

### Step 1: Create PowerShell Script

1. Open **Notepad**
2. Copy and paste this:

```powershell
# Rovo Dev Automation Script

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Rovo Dev Project Generator" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

$projectName = Read-Host "Enter project name"
$siteName = Read-Host "Describe your website (e.g., 'landing page with hero section')"

Write-Host ""
Write-Host "Creating project: $projectName" -ForegroundColor Yellow

# Create folder
New-Item -ItemType Directory -Path "C:\projects\$projectName" -Force | Out-Null
Set-Location "C:\projects\$projectName"

Write-Host "Folder created at C:\projects\$projectName" -ForegroundColor Green
Write-Host ""
Write-Host "Starting Rovo Dev..." -ForegroundColor Yellow

# Run Rovo Dev
& 'C:\WINDOWS\system32\acli.exe' rovodev run

# After user exits, show next steps
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "NEXT STEPS:" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host "1. Exit Rovo Dev (type /exit)" -ForegroundColor Yellow
Write-Host "2. Go to GitHub.com and create a new repo" -ForegroundColor Yellow
Write-Host "3. Upload your files: explorer ." -ForegroundColor Yellow
Write-Host "4. Connect to Vercel" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter when done"
```

3. Save as **`rovo-dev-setup.ps1`** on your Desktop

### Step 2: Run the Script

Open PowerShell and type:
```powershell
C:\Users\YourUsername\Desktop\rovo-dev-setup.ps1
```

---

## Option 3: Windows Shortcut (One-Click!)

### Create a Windows Shortcut

1. Right-click on your Desktop
2. Click **New** → **Shortcut**
3. In the target field, paste:

```
powershell.exe -Command "& {$projectName = Read-Host 'Project name'; mkdir 'C:\\projects\\$projectName'; cd 'C:\\projects\\$projectName'; Write-Host 'Run this: C:\\WINDOWS\\system32\\acli.exe rovodev auth login'; Write-Host 'Then: C:\\WINDOWS\\system32\\acli.exe rovodev run'; Read-Host 'Press Enter to continue'}"
```

4. Name it **"🚀 Start Rovo Dev"**
5. Click **Finish**
6. **Double-click the shortcut** anytime!

---

## Quick Command Cheat Sheet

Copy and paste these commands when needed:

### First Time Only (Install):
```powershell
Invoke-WebRequest -Uri https://acli.atlassian.com/windows/latest/acli_windows_amd64/acli.exe -OutFile acli.exe
```

### Every Time (Start):
```powershell
C:\WINDOWS\system32\acli.exe rovodev auth login
```

```powershell
C:\WINDOWS\system32\acli.exe rovodev run
```

### Create Your Website:
At the `>` prompt in Rovo Dev, type:
```
Create me a [DESCRIBE YOUR SITE HERE]
```

---

## Pro Tips:

✅ **Save API Token** - Store your Atlassian API token in a safe notes file  
✅ **Create Desktop Shortcuts** - Pin the batch file to your taskbar  
✅ **Use Same Email** - Use the same Atlassian email every time  
✅ **Document Your Prompts** - Save your best website descriptions  
✅ **GitHub Templates** - Copy your README from this project  

---

## Workflow Summary:

1. **Double-click `quick-start.bat`**
2. **Enter project name** (e.g., "my-ecommerce-site")
3. **PowerShell opens** in your project folder
4. **Run login command** (first time only)
5. **Run Rovo Dev command**
6. **Describe your website** in plain English
7. **AI builds it** (5-10 minutes)
8. **Push to GitHub** (drag & drop files)
9. **Deploy to Vercel** (1 click)
10. **Website is LIVE!** 🎉

---

## Next Level: Create Your Own Scripts

Once comfortable, you can:
- Modify these scripts to your preferences
- Add automatic GitHub push commands
- Add email notifications when site is ready
- Create different shortcuts for different site types

---

**Questions?** Check the main README.md for the complete step-by-step guide!

**Happy building! 🚀**
