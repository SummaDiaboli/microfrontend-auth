#!/bin/bash
# This script installs all npm dependencies for every sub-project.
set -e # Exit immediately if a command exits with a non-zero status.

echo "--- Installing all project dependencies ---"
echo "This may take a few minutes..."

# Get the directory where the script is located to run commands from the project root
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
cd "$SCRIPT_DIR"

# List of all directories with a package.json
directories=(
    "remotes/profile-app"
    "remotes/shop-app"
    "setup-1-localstorage/auth-server"
    "setup-1-localstorage/shell-host"
    "setup-2-cookies/auth-server"
    "setup-2-cookies/shell-host"
    "setup-3-bff/auth-provider"
    "setup-3-bff/shell-bff"
)

# Loop through each directory and run npm install
for dir in "${directories[@]}"; do
    echo ""
    echo "-------------------------------------------"
    echo ">>> Installing dependencies in: $dir"
    echo "-------------------------------------------"
    (cd "$dir" && npm install)
done

echo ""
echo "--- All dependencies installed successfully! ---"
echo "You can now run the project using ./manual_runner.sh"
