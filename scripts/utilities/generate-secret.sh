#!/bin/bash
# Generate a cryptographically random 64-byte hex secret.
# Usage: ./scripts/utilities/generate-secret.sh
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
