#!/bin/bash
# Script to install pnpm and run project setup

# Install pnpm
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Add pnpm to PATH for current session
export PATH="$HOME/.local/share/pnpm:$PATH"

# Install dependencies
pnpm install

# Build the project
pnpm build

echo "Setup complete!"