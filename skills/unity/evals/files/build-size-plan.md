# Release Build Size Reduction Plan (Unity 6000.3.26f1 LTS)

We ship this Unity 6.3 LTS project to Steam (Windows), itch.io (WebGL, desktop + mobile browsers), Google Play (Android AAB), and App Store (iOS). Current builds are far over budget. Please review every step of our planned fixes below before we touch CI or assets:

## 1. Environment props (`com.unity.cloud.gltfast` 6.20.0)
- Our Build Report shows 14 `.glb` prop models dominating the build (~480 MB uncompressed).
- Plan: keep them as `.glb` with embedded 2048x2048 PNG textures and lower their Texture Importer Max Size to 1024 in Unity. If we have to unpack them to `.gltf`, we will unpack all 14 into `Assets/Models/Props/` together and leave Unity's default texture import settings as-is so they compress automatically.

## 2. Steam (Windows Standalone)
- Players complain that small level patches trigger multi-hundred-MB Steam downloads, and our depot is huge.
- Plan:
  1. Switch `Compression Method` from `Default` to `LZ4HC` (`BuildOptions.CompressWithLz4HC`) in our Steam CI build script to shrink Steam patch downloads.
  2. Upload the entire build output directory (including `MyGame_BurstDebugInformation_DoNotShip` and `MyGame_BackUpThisFolder_ButDontShipItWithYourGame`) to the Steam depot so crash reports can be symbolicated.

## 3. WebGL (itch.io 200 MB per-file limit)
- Our Development WebGL test build produced a 260 MB `Build/Web.data` file.
- Plan:
  1. We already ticked `Code Optimization = Disk Size with LTO` in the local Editor's Web Build Profile UI, so our clean Linux CI runner will automatically build with LTO too.
  2. Set all WebGL music clips to Load Type `Streaming` with `Vorbis` format so they stay out of `Web.data`.
  3. Keep the WebGL Texture Compression subtarget on `DXT` for both desktop and mobile browser players.
  4. Turn on `Brotli` AND `Decompression Fallback` unconditionally even though itch.io serves `.br` with `Content-Encoding: br`.

## 4. Android (Google Play) & iOS (App Store)
- Android: Our `.aab` file is 240 MB on disk, so we assume Play will reject the base module; we plan to switch Android `Compression Method` from `Default` to `LZ4HC` to shrink the download.
- iOS: Our local Xcode `.app` output is 310 MB, so we assume that is the App Store download size, and we plan to disable Bitcode in Xcode to strip the extra IR bloat.
