#!/usr/bin/env bash
set -euo pipefail

# Installs a portable Temurin JDK 21 and Android SDK command-line tools
# without requiring root/sudo privileges.

TOOLCHAIN_DIR="${ANDROID_TOOLCHAIN_DIR:-$HOME/.android-toolchain}"
JDK_DIR="$TOOLCHAIN_DIR/jdk"
SDK_DIR="$TOOLCHAIN_DIR/sdk"
CMDLINE_URL="https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip"
JDK_URL="https://api.adoptium.net/v3/binary/latest/21/ga/linux/x64/jdk/hotspot/normal/eclipse"

mkdir -p "$JDK_DIR" "$SDK_DIR/cmdline-tools"

if [ ! -x "$JDK_DIR/bin/java" ]; then
  echo "Downloading portable Temurin JDK 21..."
  curl -sSL -o "$TOOLCHAIN_DIR/jdk21.tar.gz" "$JDK_URL"
  tar -xzf "$TOOLCHAIN_DIR/jdk21.tar.gz" -C "$JDK_DIR" --strip-components=1
  rm -f "$TOOLCHAIN_DIR/jdk21.tar.gz"
fi

if [ ! -x "$SDK_DIR/cmdline-tools/latest/bin/sdkmanager" ]; then
  echo "Downloading Android SDK command-line tools..."
  curl -sSL -o "$TOOLCHAIN_DIR/cmdline.zip" "$CMDLINE_URL"
  rm -rf "$SDK_DIR/cmdline-tools/latest" "$SDK_DIR/cmdline-tools/cmdline-tools"
  unzip -q -o "$TOOLCHAIN_DIR/cmdline.zip" -d "$SDK_DIR/cmdline-tools"
  mv "$SDK_DIR/cmdline-tools/cmdline-tools" "$SDK_DIR/cmdline-tools/latest"
  rm -f "$TOOLCHAIN_DIR/cmdline.zip"
fi

export JAVA_HOME="$JDK_DIR"
export ANDROID_HOME="$SDK_DIR"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"

echo "Accepting Android SDK licenses and installing build packages..."
yes | sdkmanager --licenses > /dev/null 2>&1 || true
sdkmanager "platform-tools" "platforms;android-35" "build-tools;34.0.0" "build-tools;35.0.0"

echo ""
echo "Portable JDK 21 and Android SDK installed in $TOOLCHAIN_DIR"
echo "Add these exports to your shell before building:"
echo "  export JAVA_HOME=\"$JDK_DIR\""
echo "  export ANDROID_HOME=\"$SDK_DIR\""
echo "  export PATH=\"\$JAVA_HOME/bin:\$ANDROID_HOME/cmdline-tools/latest/bin:\$ANDROID_HOME/platform-tools:\$PATH\""
