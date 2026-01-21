# Abort on errors
$ErrorActionPreference = "Stop"

# Build
npm run build

# Navigate into the build output directory
Set-Location dist

# Place .nojekyll to bypass Jekyll processing
New-Item -ItemType File -Name ".nojekyll" -Force

# Init git
git init
git checkout -b gh-pages
git add -A
git commit -m 'deploy'

# Push to gh-pages branch
git push -f https://github.com/therealmaxence/OlivierEtCompagnie.git gh-pages

# Go back
Set-Location ..
