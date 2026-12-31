# How to push to GitHub from the terminal

## One-time setup

```bash
apk add git github-cli
```
Installs git and the GitHub CLI (`gh`) on Alpine.

```bash
git config --global user.name "Your Name"
```
Sets the name shown on your commits.

```bash
git config --global user.email "you@example.com"
```
Sets the email shown on your commits, which is visible in public repos.

```bash
git config --global init.defaultBranch main
```
Makes new repos start on `main` instead of `master`.

```bash
git config --global push.autoSetupRemote true
```
Lets plain `git push` work the first time you push a new branch.

```bash
gh auth login
```
Logs you in to GitHub.

## Create a repo and push it

Run these inside your project folder.

```bash
git init
```
Turns the folder into a git repo.

```bash
git add .
```
Selects all your changes for the next commit.

```bash
git commit -m "First commit"
```
Saves the selected changes as a commit on your device.

```bash
gh repo create my-repo --private --source=. --remote=origin --push
```
Creates the repo on GitHub, links this folder to it, and pushes (use `--public` to let anyone see it).

## Push later changes

```bash
git status
```
Shows what has changed.

```bash
git add .
```
Selects all your changes.

```bash
git commit -m "Describe what changed"
```
Saves them as a commit.

```bash
git push
```
Uploads your commits to GitHub.

## Fixes

```bash
git branch -M main
```
Renames the current branch to `main`, for when `src refspec main does not match any` appears because you are on `master`.

```bash
git push -u origin main
```
Pushes `main` and links it to GitHub, which fixes `no upstream branch`.

```bash
git pull --rebase
```
Gets commits you don't have from GitHub, which fixes `rejected (fetch first)`.

```bash
gh auth setup-git
```
Makes git use your `gh` login, which fixes `Authentication failed`.

```bash
gh auth status
```
Shows which GitHub account you are logged in to.

```bash
git remote -v
```
Shows which GitHub repo this folder pushes to.
