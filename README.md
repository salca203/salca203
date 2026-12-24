# FRAME

Native Android gallery starter project built with Kotlin and Jetpack Compose.

## Included

- Local image and video discovery through Android MediaStore
- Android 13 and 14 media permission declarations, including selected photo access
- Lazy thumbnail grid powered by Coil
- Three, two, and four column grid cycling
- Full screen swipe viewer with pinch zoom
- Android share sheet
- Local in-session favorites and album name creation
- Dark and light appearance switch
- Basic filename and date search
- Collections for favorites, videos, recent media, and screenshots

## Build

Open this folder in Android Studio (Giraffe or newer), allow Gradle sync, then choose Build > Build Bundle(s) / APK(s) > Build APK(s). The debug APK is normally written to `app/build/outputs/apk/debug/app-debug.apk`.

This environment did not contain the Android SDK or Gradle and had no network access to download them, so an APK could not be compiled or runtime-tested here.

## Scope note

This is a functional first implementation, not yet the complete specification. Album contents and favorites are currently held in app memory and are not persisted across process restarts. Album membership editing, Room persistence, settings persistence, automatic media refresh on resume, detailed metadata, and production QA still need implementation before treating this as a finished gallery product.
