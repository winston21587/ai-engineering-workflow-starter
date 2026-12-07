param(
    [string]$RepoName = "ai-engineering-workflow-starter",
    [string]$Visibility = "--public"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path ".git")) {
    git init -b main
}

git add .
try {
    git commit -m "chore: initial modular AI engineering workflow repository"
} catch {
    Write-Host "Nothing new to commit or commit already exists."
}

if (Get-Command gh -ErrorAction SilentlyContinue) {
    gh repo create $RepoName $Visibility --source=. --remote=origin --push
    Write-Host ""
    Write-Host "Repository published! Enable 'Template repository' in GitHub Settings to reuse in 1 click."
} else {
    Write-Host ""
    Write-Host "Git repository initialized locally."
    Write-Host "Install GitHub CLI (gh) or add your remote manually:"
    Write-Host "  git remote add origin https://github.com/<your-username>/$RepoName.git"
    Write-Host "  git push -u origin main"
}
